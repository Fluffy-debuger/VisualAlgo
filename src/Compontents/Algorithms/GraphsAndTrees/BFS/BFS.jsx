import React, { useState } from 'react';
import './bfs.css';
import Graph from '../GraphComponents/Graph';

function BFS() {
  const [inputValue, setInputValue] = useState('');
  const [connectednodes, setConnectedNodes] = useState('');
  const [graphData, setGraphData] = useState([]);
  const [showGraph, setShowGraph] = useState(false);

  const [bfsSteps, setBfsSteps] = useState([]);
  const [queue, setQueue] = useState([]);
  const [visited, setVisited] = useState([]);
  const [highlights, setHighlights] = useState({ nodes: [], edges: [] });
  const [currentStep, setCurrentStep] = useState(0);

  const handleInputChange = (e) => setInputValue(e.target.value);
  const handleConnectedChange = (e) => setConnectedNodes(e.target.value);

  const pushElement = () => {
    const newNode = {
      node: inputValue.trim(),
      connectednodes: connectednodes
        .split(',')
        .map((x) => x.trim())
        .filter((x) => x !== ''),
      directed: false,
    };
    if (!newNode.node) return;
    setGraphData((prev) => [...prev, newNode]);
    setInputValue('');
    setConnectedNodes('');
  };

  const buildAdjList = (data) => {
    const adj = {};
    data.forEach(({ node, connectednodes }) => {
      if (!adj[node]) adj[node] = [];
      connectednodes.forEach((conn) => {
        adj[node].push(conn);
        // Undirected: add reverse link
        if (!adj[conn]) adj[conn] = [];
        if (!adj[conn].includes(node)) adj[conn].push(node);
      });
    });
    return adj;
  };

  const runBFS = (start) => {
    const adj = buildAdjList(graphData);
    const visitedSet = new Set();
    const steps = [];

    const q = [start];
    visitedSet.add(start);
    steps.push({
      queue: [...q],
      visited: [...visitedSet],
      highlights: { nodes: [start], edges: [] },
      log: `Start at node ${start}`,
    });

    while (q.length > 0) {
      const node = q.shift();
      const neighbors = adj[node] || [];

      for (const neighbor of neighbors) {
        if (!visitedSet.has(neighbor)) {
          visitedSet.add(neighbor);
          q.push(neighbor);
          steps.push({
            queue: [...q],
            visited: [...visitedSet],
            highlights: {
              nodes: [neighbor],
              edges: [[node, neighbor]],
            },
            log: `Visit ${neighbor} from ${node}`,
          });
        }
      }
    }

    setBfsSteps(steps);
    setCurrentStep(0);
    setShowGraph(true);
  };

  const nextStep = () => {
    if (currentStep < bfsSteps.length) {
      const step = bfsSteps[currentStep];
      setQueue(step.queue);
      setVisited(step.visited);
      setHighlights(step.highlights);
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <div className="main">
      <div className="left">
        <div className="titlename">
          <span>Breadth First Search</span>
        </div>

        <div className="textsteps">
          <span className="textstyle">Algorithm Steps</span>
        </div>

        <div className="step-log">
          <span className="textstyle">Step-by-Step Log:</span>
          <ul className="step-log">
            {bfsSteps.slice(0, currentStep).map((step, index) => (
              <li key={index}>{step.log}</li>
            ))}
          </ul>
        </div>

        <div className="controls">
          <span className="textstyle">Input:</span>
          <div className="inputfields">
            <input
              type="text"
              placeholder="Enter node e.g. A or 1"
              value={inputValue}
              onChange={handleInputChange}
            />
            <input
              type="text"
              placeholder="Enter connected nodes e.g. B,C"
              value={connectednodes}
              onChange={handleConnectedChange}
            />
          </div>
          <div className="inputfields">
            <button className="btn" onClick={pushElement}>
              Push
            </button>
            <button
              className="btn"
              onClick={() => runBFS(graphData[0]?.node)}
              disabled={graphData.length === 0}
            >
              Run BFS
            </button>
            <button
              className="btn"
              onClick={nextStep}
              disabled={currentStep >= bfsSteps.length}
            >
              Next Step
            </button>
          </div>
        </div>

        <div className="textstyle">Queue: [{queue.join(', ')}]</div>
        <div className="textstyle">Visited: [{visited.join(', ')}]</div>
        
          <div className="textstyle">Graph Data: 
            <pre className='step-log'>
              {JSON.stringify(graphData, null, 2)}
            </pre>
          </div>
        

      </div>

      <div className="right">
        {showGraph ? (
          <Graph graphData={graphData} highlights={highlights} />
        ) : (
          <div className="placeholder">Graph will appear here</div>
        )}
      </div>
    </div>
  );
}

export default BFS;

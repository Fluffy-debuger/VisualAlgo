import React, { useState } from 'react';
//import './dfs.css';
import Graph from '../GraphComponents/Graph';

function DFS() {
  const [inputValue, setInputValue] = useState('');
  const [connectednodes, setConnectedNodes] = useState('');
  const [graphData, setGraphData] = useState([]);
  const [showGraph, setShowGraph] = useState(false);

  const [dfsSteps, setDfsSteps] = useState([]);
  const [visited, setVisited] = useState([]);
  const [stack, setStack] = useState([]);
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
        if (!adj[conn]) adj[conn] = [];
        if (!adj[conn].includes(node)) adj[conn].push(node); // undirected
      });
    });
    return adj;
  };

  const runDFS = (start) => {
    const adj = buildAdjList(graphData);
    const visitedSet = new Set();
    const steps = [];

    const s = [start];

    steps.push({
      stack: [...s],
      visited: [],
      highlights: { nodes: [start], edges: [] },
      log: `Push ${start} to stack`,
    });

    while (s.length > 0) {
      const node = s.pop();

      if (!visitedSet.has(node)) {
        visitedSet.add(node);
        steps.push({
          stack: [...s],
          visited: [...visitedSet],
          highlights: { nodes: [node], edges: [] },
          log: `Visit ${node}`,
        });

        const neighbors = [...(adj[node] || [])].reverse(); // reverse for consistent left-to-right DFS
        for (const neighbor of neighbors) {
          if (!visitedSet.has(neighbor)) {
            s.push(neighbor);
            steps.push({
              stack: [...s],
              visited: [...visitedSet],
              highlights: {
                nodes: [neighbor],
                edges: [[node, neighbor]],
              },
              log: `Push ${neighbor} from ${node}`,
            });
          }
        }
      }
    }

    setDfsSteps(steps);
    setCurrentStep(0);
    setShowGraph(true);
  };

  const nextStep = () => {
    if (currentStep < dfsSteps.length) {
      const step = dfsSteps[currentStep];
      setStack(step.stack);
      setVisited(step.visited);
      setHighlights(step.highlights);
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <div className="main">
      <div className="left">
        <div className="titlename">
          <span>Depth First Search</span>
        </div>

        <div className="textsteps">
          <span className="textstyle">Algorithm Steps</span>
        </div>

        <div className="step-log">
          <span className="textstyle">Step-by-Step Log:</span>
          <ul className="log-list">
            {dfsSteps.slice(0, currentStep).map((step, index) => (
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
              onClick={() => runDFS(graphData[0]?.node)}
              disabled={graphData.length === 0}
            >
              Run DFS
            </button>
            <button
              className="btn"
              onClick={nextStep}
              disabled={currentStep >= dfsSteps.length}
            >
              Next Step
            </button>
          </div>
        </div>

        <div className="textstyle">Stack: [{stack.join(', ')}]</div>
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

export default DFS;

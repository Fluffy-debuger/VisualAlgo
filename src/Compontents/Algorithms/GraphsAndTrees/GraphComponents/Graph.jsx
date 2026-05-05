import React, { useEffect, useState } from 'react';
import './graph.css';

const Graph = ({ graphData, highlights = { nodes: [], edges: [] } }) => {
  const [positions, setPositions] = useState({});

  useEffect(() => {
    const newPositions = {};
    const radius = 150;
    const centerX = 250;
    const centerY = 200;
    const totalNodes = graphData.length;

    graphData.forEach((node, index) => {
      const angle = (2 * Math.PI * index) / totalNodes;
      newPositions[node.node] = {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };
    });

    setPositions(newPositions);
  }, [graphData]);

  const nodeIdSet = new Set(graphData.map((n) => n.node));

  const isEdgeHighlighted = (from, to) =>
    highlights.edges.some(
      ([src, tgt]) =>
        (src === from && tgt === to) || (src === to && tgt === from) // undirected
    );

  const edges = [];
  graphData.forEach((node) => {
    node.connectednodes?.forEach((targetId) => {
      if (nodeIdSet.has(targetId)) {
        const from = positions[node.node];
        const to = positions[targetId];
        if (from && to) {
          edges.push(
            <line
              key={`${node.node}-${targetId}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isEdgeHighlighted(node.node, targetId) ? 'orange' : '#444'}
              strokeWidth={isEdgeHighlighted(node.node, targetId) ? 4 : 2}
              // markerEnd="url(#arrowhead)" 
            />
          );
        }
      }
    });
  });

  return (
    <svg width="500" height="400" style={{ border: '1px solid #ccc' }}>
      {/* <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="10"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill="#444" />
        </marker>
      </defs> */}

      {edges}

      {graphData.map((node) => {
        const pos = positions[node.node];
        const isHighlighted = highlights.nodes.includes(node.node);
        return (
          pos && (
            <g key={node.node}>
              <circle
                cx={pos.x}
                cy={pos.y}
                r={20}
                fill={isHighlighted ? '#ff9800' : '#121212'}
                stroke={isHighlighted ? '#d84315' : 'none'}
                strokeWidth="3"
              />
              <text
                x={pos.x}
                y={pos.y + 5}
                textAnchor="middle"
                fill="white"
                fontSize="14"
              >
                {node.node}
              </text>
            </g>
          )
        );
      })}
    </svg>
  );
};

export default Graph;

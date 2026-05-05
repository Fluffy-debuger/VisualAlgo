import React, { useState, useEffect } from 'react';
import './merge.css';

function MergeSortVisualizer() {
  const [inputValue, setInputValue] = useState('');
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [arrayState, setArrayState] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [log, setLog] = useState([]);
  const [speed, setSpeed] = useState(800);
  const [divideSnapshots, setDivideSnapshots] = useState([]);

  useEffect(() => {
    if (!isSorting || currentStep >= steps.length) return;

    const timer = setTimeout(() => {
      const step = steps[currentStep];
      setArrayState(step.array);
      setLog((prev) => [...prev, step.log]);
      setCurrentStep((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [currentStep, isSorting, steps, speed]);

  const handleInput = (e) => {
    setInputValue(e.target.value);
  };

  const handleSpeedChange = (e) => {
    setSpeed(Number(e.target.value));
  };

  const startSort = () => {
    const arr = inputValue.split(',').map(Number);
    const tempSteps = [];
    const snapshots = [];
    divideAndMerge([...arr], tempSteps, snapshots);
    setSteps(tempSteps);
    setArrayState([...arr]);
    setCurrentStep(0);
    setLog([]);
    setDivideSnapshots(snapshots);
    setIsSorting(true);
  };

  const divideAndMerge = (arr, steps, snapshots, depth = 0) => {
    recordDivide(arr, snapshots, depth);
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = divideAndMerge(arr.slice(0, mid), steps, snapshots, depth + 1);
    const right = divideAndMerge(arr.slice(mid), steps, snapshots, depth + 1);

    const merged = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
      if (left[i] < right[j]) {
        merged.push(left[i++]);
      } else {
        merged.push(right[j++]);
      }
      steps.push({
        array: [...merged, ...left.slice(i), ...right.slice(j)],
        log: `Merging [${left}] and [${right}] → [${[...merged, ...left.slice(i), ...right.slice(j)]}]`
      });
    }

    while (i < left.length) {
      merged.push(left[i++]);
      steps.push({
        array: [...merged, ...left.slice(i), ...right.slice(j)],
        log: `Adding remaining from left: ${merged}`
      });
    }
    while (j < right.length) {
      merged.push(right[j++]);
      steps.push({
        array: [...merged, ...left.slice(i), ...right.slice(j)],
        log: `Adding remaining from right: ${merged}`
      });
    }

    return merged;
  };

  const recordDivide = (arr, snapshots, depth) => {
    if (!snapshots[depth]) snapshots[depth] = [];
    snapshots[depth].push(arr);
  };

  return (
    <div className="main">
      <div className="left">
        <h2>Merge Sort</h2>

        <div className="controls">
          <input
            type="text"
            placeholder="eg. 10,4,6,3"
            value={inputValue}
            onChange={handleInput}
          />
          <button className="btn" onClick={startSort}>Visualize</button>

          <label>Speed: {speed}ms</label>
          <input type="range" min="100" max="1500" value={speed} onChange={handleSpeedChange} />
        </div>

        <div className="log-section">
          <h4>Step Log</h4>
          <ul>
            {log.map((entry, i) => (
              <li key={i}>{entry}</li>
            ))}
          </ul>
        </div>

        <div className="divide-visual">
          <h4>Divide Snapshot:</h4>
          {divideSnapshots.map((level, i) => (
            <div key={i} className="divide-level">
              {level.map((group, j) => (
                <div key={j} className="group-box">{JSON.stringify(group)}</div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="right">
        {arrayState.map((val, idx) => (
          <div key={idx} className="gridbox">{val}</div>
        ))}
      </div>
    </div>
  );
}

export default MergeSortVisualizer;

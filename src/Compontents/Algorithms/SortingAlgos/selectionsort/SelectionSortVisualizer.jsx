import React, { useState, useEffect } from 'react';
//import '../bubblesort/bubble.css';

const selectionSteps = [
  "Start at the beginning of the array.",
  "Find the smallest element in the unsorted part.",
  "Swap it with the first unsorted element.",
  "Move the boundary of the sorted part one step forward.",
  "Repeat until the array is sorted.",
  "Sorting finished."
];

function SelectionSortVisualizer() {
  const [inputValue, setInputValue] = useState('');
  const [array, setArray] = useState([]);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [highlightedStep, setHighlightedStep] = useState(null);
  const [comparing, setComparing] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [log, setLog] = useState([]);
  const [speed, setSpeed] = useState(500);

  const handleInput = (e) => setInputValue(e.target.value);
  const handleSpeedChange = (e) => setSpeed(Number(e.target.value));

  const startSort = () => {
    const arr = inputValue.split(',').map(Number);
    const tempSteps = [];
    const tempLog = [];
    let tempArray = [...arr];

    for (let i = 0; i < tempArray.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < tempArray.length; j++) {
        tempSteps.push({ array: [...tempArray], comparing: [minIdx, j], step: 1 });
        if (tempArray[j] < tempArray[minIdx]) {
          minIdx = j;
        }
      }

      if (minIdx !== i) {
        [tempArray[i], tempArray[minIdx]] = [tempArray[minIdx], tempArray[i]];
        tempSteps.push({ array: [...tempArray], comparing: [i, minIdx], step: 2 });
        tempLog.push(`Swapped ${tempArray[i]} and ${tempArray[minIdx]}`);
      }
    }

    tempSteps.push({ array: [...tempArray], comparing: [], step: 5 });
    tempLog.push("Sorted!");

    setSteps(tempSteps);
    setLog(tempLog);
    setCurrentStep(0);
    setIsSorting(true);
  };

  useEffect(() => {
    if (!isSorting || currentStep >= steps.length) return;

    const timer = setTimeout(() => {
      const step = steps[currentStep];
      setArray(step.array);
      setComparing(step.comparing);
      setHighlightedStep(step.step);
      setCurrentStep((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [currentStep, isSorting, speed]);

  return (
    <div className="main">
      <div className="left">
        <div className="titlename"><span>Selection Sort</span></div>
        <div className="textsteps">
          <span className='textstyle'>Algorithm Steps:</span>
          <ul className='controls'>
            {selectionSteps.map((txt, i) => (
              <li key={i} className={highlightedStep === i ? 'highlighted' : ''}>{txt}</li>
            ))}
          </ul>
        </div>
        <div className="step-log">
          <span className='textstyle'>Step Log:</span>
          <ul>{log.map((l, i) => <li key={i}>{l}</li>)}</ul>
        </div>
        <div className="controls">
          <span className='textstyle'>Input:</span>
          <div className='inputfields'>
          <input type="text" value={inputValue} onChange={handleInput} placeholder="e.g. 5,2,9,1" />
          <button onClick={startSort} className='btn'>Visualize</button>
          </div>
          <span className='textstyle'>Speed:</span>
          <input type="range" min="100" max="1500" value={speed} onChange={handleSpeedChange} />
          <div>{speed}ms</div>
        </div>
      </div>
      <div className="right">
        {array.map((num, idx) => (
          <div className={`gridbox ${comparing.includes(idx) ? 'comparing' : ''}`} key={idx}>
            {num}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SelectionSortVisualizer;

import React, { useState, useEffect } from 'react';

const insertionSteps = [
  "Start with the second element.",
  "Compare with elements before it.",
  "Shift elements that are greater.",
  "Insert the current element in the correct position.",
  "Repeat for all elements.",
  "Sorting finished."
];

function InsertionSortVisualizer() {
  const [inputValue, setInputValue] = useState('');
  const [array, setArray] = useState([]);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [comparing, setComparing] = useState([]);
  const [highlightedStep, setHighlightedStep] = useState(null);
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

    for (let i = 1; i < tempArray.length; i++) {
      let key = tempArray[i];
      let j = i - 1;
      tempLog.push(`Insert ${key}`);

      while (j >= 0 && tempArray[j] > key) {
        tempSteps.push({ array: [...tempArray], comparing: [j, j + 1], step: 2 });
        tempArray[j + 1] = tempArray[j];
        tempLog.push(`Shift ${tempArray[j]} right`);
        j--;
      }

      tempArray[j + 1] = key;
      tempSteps.push({ array: [...tempArray], comparing: [j + 1], step: 3 });
      tempLog.push(`Insert ${key} at position ${j + 1}`);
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
        <div className="titlename"><span>Insertion Sort</span></div>
        <div className="textsteps">
          <span className='textstyle'>Algorithm Steps:</span>
          <ul className='controls'>
            {insertionSteps.map((txt, i) => (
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
         <div className="inputfields">
           <input type="text" value={inputValue} onChange={handleInput} placeholder="e.g. 8,3,1,6" />
          <button className="btn" onClick={startSort}>Visualize</button>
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

export default InsertionSortVisualizer;

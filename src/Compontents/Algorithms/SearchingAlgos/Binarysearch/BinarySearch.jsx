import React, { useState, useEffect } from 'react';
import './BinarySearch.css';

function BinarySearch() {
  const [inputValue, setInputValue] = useState('');
  const [target, setTarget] = useState('');
  const [array, setArray] = useState([]);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [highlightedStep, setHighlightedStep] = useState(null);
  const [comparing, setComparing] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [log, setLog] = useState([]);
  const [speed, setSpeed] = useState(700);

  const stepDescriptions = [
    "Sort the array (required for binary search).",
    "Set low and high pointers.",
    "Find the middle element.",
    "Compare middle element with target.",
    "If equal, return index.",
    "If target is less, move high to mid-1.",
    "If target is more, move low to mid+1.",
    "Repeat until found or low > high."
  ];

  const handleInputChange = (e) => setInputValue(e.target.value);
  const handleTargetChange = (e) => setTarget(e.target.value);
  const handleSpeedChange = (e) => setSpeed(Number(e.target.value));

  const startSearch = () => {
    const sortedArray = inputValue.split(',').map(Number).sort((a, b) => a - b);
    const targetVal = Number(target);
    const tempSteps = [];
    const tempLog = [];

    let low = 0;
    let high = sortedArray.length - 1;

    tempSteps.push({ array: [...sortedArray], comparing: [], step: 0 });
    tempLog.push(`Sorted array: [${sortedArray.join(', ')}]`);

    while (low <= high) {
      let mid = Math.floor((low + high) / 2);
      tempSteps.push({ array: [...sortedArray], comparing: [low, mid, high], step: 2 });
      tempLog.push(`Comparing middle value ${sortedArray[mid]} at index ${mid}`);

      if (sortedArray[mid] === targetVal) {
        tempSteps.push({ array: [...sortedArray], comparing: [mid], found: true, step: 4 });
        tempLog.push(`Element found at index ${mid}`);
        break;
      } else if (sortedArray[mid] < targetVal) {
        tempSteps.push({ array: [...sortedArray], comparing: [mid], step: 6 });
        tempLog.push(`Target greater than middle. Move low to mid + 1`);
        low = mid + 1;
      } else {
        tempSteps.push({ array: [...sortedArray], comparing: [mid], step: 5 });
        tempLog.push(`Target less than middle. Move high to mid - 1`);
        high = mid - 1;
      }
    }

    if (low > high) {
      tempSteps.push({ array: [...sortedArray], comparing: [], notFound: true, step: 7 });
      tempLog.push("Element not found.");
    }

    setArray(sortedArray);
    setSteps(tempSteps);
    setLog(tempLog);
    setCurrentStep(0);
    setIsSearching(true);
  };

  useEffect(() => {
    if (!isSearching || currentStep >= steps.length) return;

    const timer = setTimeout(() => {
      const step = steps[currentStep];
      setArray(step.array);
      setComparing(step.comparing || []);
      setHighlightedStep(step.step);
      setCurrentStep((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [currentStep, isSearching, steps, speed]);

  return (
    <div className="main">
      <div className="left">
        <div className="titlename"><span>Binary Search</span></div>
        <div className="textsteps">
          <span className='textstyle' >Algorithm Steps</span>
          <ul className='controls'>
            {stepDescriptions.map((desc, i) => (
              <li key={i} className={highlightedStep === i ? 'highlighted' : ''}>{desc}</li>
            ))}
          </ul>
        </div>

        <div className="step-log">
          <span className='textstyle' >Step-by-Step Log:</span>
          <ul>
            {log.map((entry, idx) => <li key={idx}>{entry}</li>)}
          </ul>
        </div>

        <div className="controls">
          <span className='textstyle'>Input:</span>
          <div className="inputfields">
          <input
            type="text"
            placeholder="Enter numbers e.g. 5,3,8,1"
            value={inputValue}
            onChange={handleInputChange}
          />
          <input
            type="text"
            placeholder="Enter target"
            value={target}
            onChange={handleTargetChange}
          />
          <button className="btn" onClick={startSearch}>Visualize</button>
          

          </div>

          <span>Speed Control:</span>
          <input type="range" min="100" max="1500" value={speed} onChange={handleSpeedChange} />
          <div>{speed}ms</div>
        </div>
      </div>

      <div className="right">
        {array.map((val, idx) => (
          <div
            key={idx}
            className={`gridbox ${
              comparing.includes(idx) ? 'comparing' : ''
            } ${comparing.length === 1 && comparing[0] === idx ? 'found' : ''}`}
          >
            {val}
          </div>
        ))}
      </div>
    </div>
  );
}

export default BinarySearch;

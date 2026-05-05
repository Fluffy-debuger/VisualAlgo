import React, { useState, useEffect } from 'react';
import './LinearSearch.css';

function LinearSearch() {
  const [inputValue, setInputValue] = useState('');
  const [array, setArray] = useState([]);
  const [keyElement, setKeyElement] = useState('');
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [comparing, setComparing] = useState(null);
  const [foundIndex, setFoundIndex] = useState(null);
  const [highlightedStep, setHighlightedStep] = useState(null);
  const [speed, setSpeed] = useState(500);
  const [arrayLog, setArrayLog] = useState([]);

  const instructionSteps = [
    "Start at the beginning of the list.",
    "Compare the current element with the target/key element.",
    "If a match is found, return the index.",
    "If no match, move to the next element.",
    "Repeat steps 2-4.",
    "If the end is reached without a match, return -1."
  ];

  const handleInput = (e) => setInputValue(e.target.value);
  const handleKeyInput = (e) => setKeyElement(e.target.value);
  const handleSpeedChange = (e) => setSpeed(Number(e.target.value));

  const startSearch = () => {
    const inputArray = inputValue.split(',').map(Number);
    const key = Number(keyElement);
    const tempSteps = [];
    const log = [];

    for (let i = 0; i < inputArray.length; i++) {
      tempSteps.push({
        array: [...inputArray],
        comparingIndex: i,
        found: inputArray[i] === key,
        index: i,
        stepText: inputArray[i] === key ? `Element ${key} found at index ${i}` : `Comparing ${inputArray[i]} with ${key}`
      });

      log.push(`Step ${i + 1}: Compared ${inputArray[i]} with ${key}`);
      if (inputArray[i] === key) {
        break;
      }
    }

    if (!inputArray.includes(key)) {
      tempSteps.push({
        array: [...inputArray],
        comparingIndex: null,
        found: false,
        index: -1,
        stepText: `Element ${key} not found in array.`
      });
      log.push(`Element ${key} not found.`);
    }

    setArray([...inputArray]);
    setSteps(tempSteps);
    setCurrentStep(0);
    setComparing(null);
    setFoundIndex(null);
    setIsSearching(true);
    setArrayLog(log);
  };

  useEffect(() => {
    if (!isSearching || currentStep >= steps.length) return;

    const timer = setTimeout(() => {
      const step = steps[currentStep];
      setArray(step.array);
      setComparing(step.comparingIndex);
      setHighlightedStep(step.found ? 2 : 1);
      if (step.found) setFoundIndex(step.index);
      setArrayLog((prev) => [...prev, step.stepText]);
      setCurrentStep((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [currentStep, isSearching, speed, steps]);

  return (
    <div className="main">
      <div className="left">
        <div className="titlename"><span>Linear Search</span></div>

        <div className="textsteps">
          <span className='textstyle'>Algorithm Steps:</span>
          <ul className='controls'>
            {instructionSteps.map((txt, i) => (
              <li key={i} className={highlightedStep === i ? 'highlighted' : ''}>{txt}</li>
            ))}
          </ul>
        </div>

        <div className="step-log">
          <span className='textstyle'>Step-by-Step Log:</span>
          <ul>
            {arrayLog.map((log, idx) => (
              <li key={idx}>{log}</li>
            ))}
          </ul>
        </div>

        <div className="controls">
          <span className='textstyle'>Input:</span>
          <div className="inputfields">
            <input type="text" placeholder="eg. 10,1,4,2" value={inputValue} onChange={handleInput} />
            <input type="text" placeholder="Search element" value={keyElement} onChange={handleKeyInput} />
            <button className="btn" onClick={startSearch}>Visualize</button>
          </div>

          <span>Speed Control:</span>
          <input type="range" min="100" max="1500" value={speed} onChange={handleSpeedChange} />
          <div>{speed}ms</div>
        </div>
      </div>

      <div className="right">
        {array.map((num, idx) => (
          <div
            key={idx}
            className={`gridbox ${comparing === idx ? 'comparing' : ''} ${foundIndex === idx ? 'found' : ''}`}
          >
            {num}
          </div>
        ))}

      </div>
    </div>
  );
}

export default LinearSearch;
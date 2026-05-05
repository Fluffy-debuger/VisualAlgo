import React, { useState, useEffect } from 'react';
// import './bubble.css';
function BubbleSortVisualizer() {
  const [inputValue, setInputValue] = useState('');
  const [array, setArray] = useState([]);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSorting, setIsSorting] = useState(false);
  const [comparing, setComparing] = useState([]);
  const [highlightedStep, setHighlightedStep] = useState(null);
  const [speed, setSpeed] = useState(500);
  const [arrayLog, setArrayLog] = useState([]);

  const sortingSteps = [
    "Start at the beginning of the list.",
    "Compare adjacent elements.",
    "Swap if necessary.",
    "Move to the next pair.",
    "Repeat for remaining elements.",
    "Sorting finished."
  ];

  const handleInput = (e) => {
    setInputValue(e.target.value);
  };

  const handleSpeedChange = (e) => {
    setSpeed(Number(e.target.value));
  };

  const startSort = () => {
    const inputArray = inputValue.split(',').map(Number);
    const tempSteps = [];
    const tempLog = [];
    let tempArray = [...inputArray];

    for (let i = 0; i < tempArray.length; i++) {
      for (let j = 0; j < tempArray.length - i - 1; j++) {
        tempSteps.push({
          array: [...tempArray],
          comparing: [j, j + 1],
          step: 1
        });

        tempLog.push(`Compare: [${tempArray.join(', ')}]`);

        if (tempArray[j] > tempArray[j + 1]) {
          [tempArray[j], tempArray[j + 1]] = [tempArray[j + 1], tempArray[j]];
          tempSteps.push({
            array: [...tempArray],
            comparing: [j, j + 1],
            swapped: true,
            step: 2
          });
          tempLog.push(`Swapped: [${tempArray.join(', ')}]`);
        }
      }
    }

    tempSteps.push({
      array: [...tempArray],
      comparing: [],
      step: 5
    });

    tempLog.push(`Sorted: [${tempArray.join(', ')}]`);

    setSteps(tempSteps);
    setArrayLog(tempLog);
    setCurrentStep(0);
    setIsSorting(true);
  };

 useEffect(() => {
  if (!isSorting || currentStep >= steps.length) return;

  const timer = setTimeout(() => {
    const step = steps[currentStep];
    setArray(step.array);
    setComparing(step.comparing);

    if (step.step === 1) setHighlightedStep(1);
    else if (step.step === 2) setHighlightedStep(2);
    else if (step.step === 5) setHighlightedStep(5);

    setCurrentStep((prev) => prev + 1);
  }, speed);

  return () => clearTimeout(timer);
}, [currentStep, isSorting, speed]);


  return (

    <div className="main">
      <div className="left">
        <div className="titlename"><span>Bubble Sort</span></div>

        <div className="textsteps">
          <span className='textstyle'>Algorithm Steps:</span>
          <ul className='controls'>
            {sortingSteps.map((txt, i) => (
              <li key={i} className={highlightedStep === i ? 'highlighted' : ''}>{txt}</li>
            ))}
          </ul>
        </div>

        <div className="step-log">
          <span className='textstyle'>Step-by-Step Array Log:</span>
          <ul>
            {arrayLog.map((log, idx) => (
              <li key={idx}>{log}</li>
            ))}
          </ul>
        </div>

        <div className="controls">
          <span className='textstyle'>Input:</span>
          <div className="inputfields">
            <input
              type="text"
              placeholder="eg. 10,1,4,2"
              value={inputValue}
              onChange={handleInput}
            />
            <button className="btn" onClick={startSort}>Visualize</button>
          </div>

          <span className='textstyle'>Speed Control:</span>
          <input type="range" min="100" max="1500" value={speed} onChange={handleSpeedChange} />
          <div>{speed}ms</div>
        </div>
      </div>

      <div className="right">
        {array.map((num, idx) => (
          <div
            className={`gridbox ${comparing.includes(idx) ? 'comparing' : ''}`}
            key={idx}
          >
            {num}
          </div>
        ))}
      </div>
    </div>
  );
}

export default BubbleSortVisualizer;

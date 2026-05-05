import React from 'react'

function VisualAlgo({elements}) {
    const ele=elements.map((i)=>(<div key={i}>{i}</div>))
  return (
    <div>
        {ele}
    </div>
  )
}

export default VisualAlgo;
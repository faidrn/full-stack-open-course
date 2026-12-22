import { useState } from 'react'

const Title = ({ text }) => {
  return (
    <h1>{text}</h1>
  )
}

const Button = ({ handleClick, text }) => {
  return (
    <button onClick={handleClick}>
      {text}
    </button>
  )
}

const Statistics  = ({ good, neutral, bad }) => {
  const all = good + neutral + bad

  if (all === 0) {
    return <p>No feedback given</p>
  }

  const average = (good - bad) / all
  const positive = (good / all) * 100

  return (
    <div>
      <p>Good {good}</p>
      <p>Neutral {neutral}</p>
      <p>Bad {bad}</p>
      <p>All {all}</p>
      <p>Average {average}</p>
      <p>Positive {positive} %</p>
    </div>
  )
}


const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGoodClicks = () => {
    const updatedGood = good + 1
    setGood(updatedGood)
    
  }

  const handleNeutralClicks = () => {
    const updatedNeutral = neutral + 1
    setNeutral(updatedNeutral)
    
  }

  const handleBadClicks = () => {
    const updatedBad = bad + 1
    setBad(updatedBad)
    
  }

  return (
    <div>
      <Title text='Give feedback' />
      <Button
        handleClick={handleGoodClicks} 
        text='Good'      
      />
      <Button
        handleClick={handleNeutralClicks} 
        text='Neutral'      
      />
      <Button
        handleClick={handleBadClicks} 
        text='Bad'      
      />
      <Title text='Statistics' />
      <Statistics 
        good={good} 
        neutral={neutral}
        bad={bad}
      />
    </div>
  )
}

export default App

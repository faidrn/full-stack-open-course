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

const Statistics  = ({
  good, 
  neutral,
  bad, 
  total, 
  average, 
  positive
}) => {
  return (
    <div>
      <p>Good {good}</p>
      <p>Neutral {neutral}</p>
      <p>Bad {bad}</p>
      <p>All {total}</p>
      <p>Average {average}</p>
      <p>Positive {positive} %</p>
    </div>
  )
}


const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [total, setTotal] = useState(0)
  const [average, setAverage] = useState(0)
  const [positive, setPositive] = useState(0)

  const handleGoodClicks = () => {
    const updatedGood = good + 1
    const updatedGoodTotal = updatedGood + neutral + bad
    
    setGood(updatedGood)
    setTotal(updatedGoodTotal)
    setAverage((updatedGood + (bad * -1)) / updatedGoodTotal)
    setPositive(
      (updatedGood / updatedGoodTotal) * 100
    )
  }

  const handleNeutralClicks = () => {
    const updatedNeutral = neutral + 1
    const updatedNeutralTotal = good + updatedNeutral + bad

    setNeutral(updatedNeutral)
    setTotal(updatedNeutralTotal)
    setAverage((good + (bad * -1)) / updatedNeutralTotal)
    setPositive(
      (good / updatedNeutralTotal) * 100
    )
  }

  const handleBadClicks = () => {
    const updatedBad = bad + 1
    const updatedBadTotal = good + neutral + updatedBad

    setBad(updatedBad)
    setTotal(updatedBadTotal)
    setAverage((good + (updatedBad * -1)) / updatedBadTotal)
    setPositive(
      (good / updatedBadTotal) * 100
    )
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
        total={total}
        average={average}
        positive={positive}
      />
    </div>
  )
}

export default App

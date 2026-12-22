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


const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const setToGood = (newGoodValue) => {
    setGood(newGoodValue)
  }

  const setToNeutral = (newNeutralValue) => {
    setNeutral(newNeutralValue)
  }

  const setToBad = (newBadValue) => {
    setBad(newBadValue)
  }

  return (
    <div>
      <Title text='Give feedback' />
      <Button
        handleClick={() => setToGood(good + 1)} 
        text='Good'      
      />
      <Button
        handleClick={() => setToNeutral(neutral + 1)} 
        text='Neutral'      
      />
      <Button
        handleClick={() => setToBad(bad + 1)} 
        text='Bad'      
      />
      <Title text='Statistics' />
      <p>Good {good}</p>
      <p>Neutral {neutral}</p>
      <p>Bad {bad}</p>
    </div>
  )
}

export default App

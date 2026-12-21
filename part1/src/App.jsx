import { use } from "react"
import { useState } from "react"


const App = () => {
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(0)
  const [allClicks, setAllClicks] = useState([])
  
  const handleLeftClick = () => {
    setAllClicks(allClicks.concat('L')) // concat agrega un nuevo elemento al array, no muta al array existente sino que devuelve una nueva copia del array con el elemento agregado
    setLeft(left + 1)
  }

  const handleRightClick = () => {
    setAllClicks(allClicks.concat('R'))
    setRight(right + 1)
  }
  


  return (
    <div>
      {left}
      <button onClick={handleLeftClick}>left</button>
      <button onClick={handleRightClick}>right</button>
      {right}
      <p>{allClicks.join(' ')}</p> {/*Llamamos al método join en el array allClicks, que une todos los elementos en un solo string, separados por el string pasado como parámetro de la función, que en nuestro caso es un espacio vacío. */}
    </div>
  )
}

export default App
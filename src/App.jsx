import { useState, useEffect } from 'react'
import './App.css'
import Quiz from './components/Quiz'
function App() {
  const initialAnswers = [null, null, null]
  const [userAnswer, setUserAnswer] = useState(initialAnswers)
  const [optionSelected, setOptionSelected] = useState("")
  const [current, setCurrent] = useState(0)

  return (
    <>
     <div className="wrapper">
        <Quiz optionSelected={optionSelected} setOptionSelected={setOptionSelected} userAnswer={ userAnswer} setUserAnswer={setUserAnswer }current={current} setCurrent={setCurrent}/>

      </div>
    </>
  )
}

export default App

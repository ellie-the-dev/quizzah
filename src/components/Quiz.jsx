import { useState } from "react"
import Result from "./Result"

const Quiz = ({optionSelected, setOptionSelected,userAnswer, setUserAnswer,current, setCurrent}) => {
    const questionBank = [
        {
            question: "What is the capital of Imo State?",
            options: ["Asaba", "Owerri","Calabar"],
            answer: "Owerri"

        },
        {
            question: "What is the 10th alphabet?",
            options: ["J", "M","Q"],
            answer: "J"

        },
        {
            question: "Whats the official language of Germany?",
            options: ["English", "French","German"],
            answer: "German"

        }
    ]

    const handleSelectOption = (op) =>{
        const newUserAnswer = [...userAnswer]
        newUserAnswer[current] = op
        setUserAnswer(newUserAnswer)
        setOptionSelected(op)
        console.log(userAnswer)
    }

    const [isFinished, setIsFinished] = useState(false)
    const selectedOption = userAnswer[current]

    const goToPrev = () =>{
        if(current > 0){
            setCurrent(current - 1)
        }
    }
    
    const goToNext = () =>{
        if(current === questionBank.length - 1 ){
            setIsFinished(true)
        }
        else{
        setCurrent(current + 1)
   
        }
    }

    
   if (isFinished){
    return <Result/>
   }
    return ( 
        <div className="quiz-wrapper">
            <h2>Question {current + 1}</h2>
            <p>{questionBank[current].question}</p>
            
            {questionBank[current].options.map((op)=>(
                <div>
                    <button onClick = {()=> handleSelectOption(op)}className={"option" + (selectedOption === op ? " selected" : "")}>{op}</button>
                </div>
            ))}

            <p>You selected : {optionSelected}</p>
            <div className="nav-btns">
                <button className="prev" onClick={goToPrev} disabled={current === 0}>Previous</button>
                <button className="next" onClick={goToNext}  disabled={!selectedOption}>
                    {current === questionBank.length - 1 ? "Finish Quiz" : "Next"}
                </button>
            </div>
        </div>
     );
}
 
export default Quiz;
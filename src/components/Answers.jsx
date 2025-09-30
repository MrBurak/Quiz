import { useRef } from "react";
import ShuffleArray from "../js/Suffler"
export default function Answers({answers, selectedAnswer, answerState, onSelect})
{
    const shuffledAnswers = useRef()
    if(!shuffledAnswers.current)
    {
      shuffledAnswers.current = ShuffleArray([...answers])
    }
    
   return <ul id="answers">
        {shuffledAnswers.current.map((answer)=>
          {
            let cssClass="";
            
            const isSelected=selectedAnswer === answer
            
            if(answerState=='answered' && isSelected)
            {
                cssClass="selected"
            }
            if((answerState=='correct' || answerState=='wrong') && isSelected)
            {
                cssClass=answerState
            }
  
            return <li key={answer} className="answer">
              <button 
                onClick={()=> onSelect(answer)} 
                className={cssClass} 
                disabled={answerState!==''}>{answer}</button>
              </li>
          })}
      </ul>
}
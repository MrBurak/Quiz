 import { useState } from "react"
 import QuestionTimer from "./QuestionTimer"
 import Answers from "./Answers"
 import QUESTIONS  from "../questions"

 export default function Question(
  {
    index,
    onSelectedAnswer,
    onTimeout})
 {

 const normalTimer =10000;
 const answeredTimer =1000;
 const resultTimer =2000;

  const [answer,setAnswer]=useState(
  {
    selectedAnswer:'',
    isCorrect:null
  })

  let timer=normalTimer;
  if(answer.selectedAnswer)
  {
      timer=answeredTimer;
  }
  if(answer.isCorrect)
  {
      timer=resultTimer;
  }

  function handleSelectAnswer(answer)
  {
    setAnswer({
      selectedAnswer:answer,
      isCorrect:null
    })
    setTimeout(()=>{
      
      setAnswer({
        selectedAnswer:answer,
        isCorrect:QUESTIONS[index].answers[0]===answer
      })
      setTimeout(()=>{
        onSelectedAnswer(answer)
      },resultTimer)

    },answeredTimer)
  }

  let answerState='';
  if(answer.selectedAnswer && answer.isCorrect!==null)
  { 
    answerState= answer.isCorrect?'correct':'wrong';
  }
  else if(answer.selectedAnswer)
  {
    answerState= 'answered';
  }
  
  return <div id="question">
    <QuestionTimer 
      key={timer}
      timeout={timer} 
      onTimeout={answer.selectedAnswer===''? onTimeout :null} 
      mode={answerState}
      />
    <h2>{QUESTIONS[index].text}</h2>
    <Answers 
      answerState={answerState} 
      answers={QUESTIONS[index].answers} 
      selectedAnswer={answer.selectedAnswer}
      onSelect={handleSelectAnswer}  
      />
  </div>
 }
     
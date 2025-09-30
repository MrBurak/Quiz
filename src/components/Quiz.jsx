import { useState, useCallback} from "react"
import QUESTIONS  from "../questions"
import Question from "./Question"
import Summary from "./Summary"



import quizcomplete from "../assets/quiz-complete.png"


export default function Quiz()
{
  const [userAnswers, SetUserAnswers]=useState([])

  const activeQuestionIndex= userAnswers.length;
  
  const quizIsCompleted= activeQuestionIndex===QUESTIONS.length;

  const handleSelectedAnswer= useCallback(function handleSelectedAnswer(selectedAnswer)
  {
    SetUserAnswers((prevUserAnswers)=>{
        return [...prevUserAnswers, selectedAnswer]
    });
  },[])

  const handleSkipAnswer=useCallback(()=>
  {
      handleSelectedAnswer(null);
  },
  [handleSelectedAnswer])



  if(quizIsCompleted)
 {
    return <Summary userAnswers={userAnswers} />
 }


  
  return <div id="quiz">
  <Question 
    key={activeQuestionIndex}
    index={activeQuestionIndex}
    onSelectedAnswer={handleSelectedAnswer}
    onTimeout={handleSkipAnswer}
    />
  </div>
}
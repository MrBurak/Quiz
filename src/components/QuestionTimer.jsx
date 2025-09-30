import { useState , useEffect } from "react";

export default function QuestionTimer({timeout, onTimeout, mode})
{

  const interval=100;

  const [remainingTime, SetRemainingTime]=useState(timeout)
  

  useEffect(()=>
    {
      var timeoutObject = setTimeout(onTimeout, timeout) 
      return ()=>
        {
          clearTimeout(timeoutObject)
        }   
    }, [timeout, onTimeout])

  
  useEffect(()=>
  {
    var intervalObject = setInterval(()=>
    {
      SetRemainingTime((prevRemainingTime) => prevRemainingTime - interval)
    }, interval)
    return ()=> 
      {
        clearInterval(intervalObject)
      }
  },[])
  

  return(
    <progress id="question-time" value={remainingTime} max={timeout} className={mode}  />
  )
}
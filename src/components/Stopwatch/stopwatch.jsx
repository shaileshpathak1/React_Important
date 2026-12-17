import { useState,useEffect } from "react";

function Stopwatch(){

const[timer,setTimer]=useState(0)
        const[isrunning,setRunning]=useState(false)
        
        useEffect(()=>{
       let timer;

       if(isrunning){
        timer=setInterval(()=>{
          setTimer(prev=>prev+10)
        },10)
       }
           
     return ()=>clearInterval(timer)

        },[isrunning]) 


 

        const formate=(value)=>value<10 ?"0"+value:value

         const mint=Math.floor(timer/60000)
         const seconds=Math.floor((timer/1000)%60)
         const milisecond=Math.floor((timer%1000)/10)

const start=()=>{
    setRunning(true)
}
const pause=()=>{
    setRunning(false)
}

const reset=()=>{
    setRunning(false)
    setTimer(0)
}
  

    return(
     <div>
         
       
        <h1> {formate(mint)}:{formate(seconds)}:{formate(milisecond)}</h1>
        
        
       <button onClick={start}>Start</button>
       <button onClick={pause}>Pause</button>
       <button onClick={reset}>Reset</button>
        
        </div>
    )
}

export default Stopwatch;




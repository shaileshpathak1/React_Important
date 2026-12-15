import { useState,useEffect } from "react";

function useDebounce(value,delay){
  const[debouncevalue,setDebounce]=useState(value)
 
useEffect(()=>{
 let timer=setTimeout(()=>{
    setDebounce(value)
 },delay)
 return ()=>clearTimeout(timer)
     
},[value,delay])

return debouncevalue;
}
export default useDebounce;
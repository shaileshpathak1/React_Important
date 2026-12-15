import useDebounce from "./useDebounce";
import { useState,useEffect } from "react";

function SearchwithDelay(){
const[text,setText]=useState('')
const[user,setData]=useState([])

 const debouncevalue=useDebounce(text,500)

 useEffect(()=>{
  fetch("https://dummyjson.com/users?limit=20&select=id,firstName,lastName")
  .then(res=>res.json())
  .then(data=>setData(data.users))
  
   
 },[debouncevalue])
const filterdata=user.filter((item)=>item.firstName.toLowerCase().includes(debouncevalue.toLowerCase()))


    return(
        <div style={{display:"flex",flexDirection:"column"}}>
          <h1>
            Hello!
        </h1>

        <input 
        style={{width:"50%"}}
        type="text"
        value={text}
        onChange={(e)=>setText(e.target.value)}
       placeholder="search"
        />
   <ul>
   {
   
   filterdata.map((item)=>(
    <li key={item.id}>{item.firstName}-{item.lastName}</li>
   ))
  
   }
   </ul>
        </div>
        
    )
}
export default SearchwithDelay;
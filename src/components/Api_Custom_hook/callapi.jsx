import { useEffect,useState } from "react";
import useApi from "./custom_apihook";
function Callapi(){

const{data,error,loading,request}=useApi()

useEffect(()=>{
    request({
        method:"get",
        url:"https://dummyjson.com/users?limit=20&select=id,firstName,lastName",
        
    })
},[])

if(loading) return <h2>Loading...</h2>
if(error) return <h2>Error...{error}</h2>

console.log(data)
    return(
        <div>

            <h1>Hello</h1>
   
            {data?.users?.map((item)=>(
                <p>{item.firstName}</p>
            ))}
        </div>
    )
}

export default Callapi;
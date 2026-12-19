import { useState } from "react";
import api from "./apifile";

function useApi(){
  const[data,setData]=useState(null)
  const[error,setError]=useState(null)
  const[loading,setLoading]=useState(null)


const request=async (config)=>{
try {  
    setLoading(true)
    setError(null)
    const response=await api(config);
    setData(response.data)
    return response.data

}
catch(err){
const message=err.message ?.data?.message|| err.message||"something went wrong";
setError(message);

}
finally{
    setLoading(false)
}

}
return{data,error,loading,request};


}
export default useApi;
import { useState } from "react";

function Multiform(){
    const[data,setData]=useState({
        "name":"",
        "email":"",
        "mobile":"",
        "address":""
    })
    const[page,setPage]=useState(1)
    const[form,setForm]=useState([])

  const setvalue=(e)=>{
    const {name,value}=e.target
    setData((prev)=>({
        ...prev,
        [name]:value,
    }))
  }

const initialData = {
    name: "",
    email: "",
    mobile: "",
    address: ""
};
    const submitform=()=>{
        console.log("submit form",data)
        setForm((prev)=>([
            ...prev,
            data
        ]))
        setData(initialData)
        setPage(1)
    }

    return(
        <div>
            <h1>MultiForm</h1>
{page===1 && (
    <div>
    <input
   type="text"
   name="name"
   placeholder="Name"
   value={data.name}
   onChange={setvalue}   
   
   /> 
   <button onClick={()=>setPage(prev=>prev+1)}>Next</button>
   </div>)
   }
   
  {page===2 && (
    <div>
    <input
   type="text"
   name="email"
   placeholder="Email"
   value={data.email}
   onChange={setvalue}   
   
   /> 
   <button onClick={()=>setPage(prev=>prev-1)}>Previous</button>
   <button onClick={()=>setPage(prev=>prev+1)}>Next</button>
   </div>)
   }

   {page===3 && (
    <div>
    <input
   type="text"
   placeholder="Mobile no"
   value={data.mobile}
   name="mobile"
   onChange={setvalue}   
   
   /> 
   <button onClick={()=>setPage(prev=>prev-1)}>Previous</button>
   <button onClick={()=>setPage(prev=>prev+1)}>Next</button>
   </div>)
   }

   {page===4 && (
    <div>
    <input
   type="text"
   placeholder="Address"
   value={data.address}
   name="address"
   onChange={setvalue}   
   
   /> 
   <button onClick={()=>setPage(prev=>prev-1)}>Previous</button>
   <button onClick={submitform}>Submit</button>
   </div>)
   }
       {form.map((item)=>(
        <div>
        <p>{item.name}</p>
        <p>{item.email}</p>
        <p>{item.mobile}</p>
        <p>{item.address}</p>
        </div>
       ))} 
        
      </div>  
    )
}

export default Multiform;


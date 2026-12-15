

import {useState,useEffect} from "react"

function Pagination(){
const[employees,setEmp]=useState([])
const[page,setPage]=useState(1)

useEffect(()=>{
  fetch("https://randomuser.me/api/?results=1000&select=id,first,last,email,company")
  .then(res=>res.json())

  .then(data=>setEmp(data.results))
 
},[])


 const itemperpage=10;
 const firstindex=(page-1)*itemperpage;
 const filterdata=employees.slice(firstindex,firstindex+itemperpage)

 return(
    <div>
        {filterdata.length}
  {filterdata.map((item)=>(
    
    <li key={item.id}>{item.name.first} {item.name.last}</li>
    
  ))}

   <button onClick={()=>setPage(page-1)} disabled={page<=1}>Previous</button>
    <label>Page:{page}</label>
    <button onClick={()=>setPage(page+1)} disabled={page>=100}>Next</button>

 </div>
 )



}

export default Pagination;
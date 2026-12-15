import { useState,useEffect } from 'react'


function Filter() {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  useEffect(()=>{
   fetch("https://jsonplaceholder.typicode.com/users")
   .then(res=>res.json())
    .then(data=>setData(data)
    )


  },[])

     const filterdata=data.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()))

    const style={
        main:{
            width:"50%"
        }
    }
     
  return (
    <>
    <input 
    style={style.main}
    type='text'
    value={search}
  onChange={(e)=>setSearch(e.target.value)}

/>
 <h1>Hello</h1>

 {filterdata.length>0 ? (filterdata.map((item)=>(
    <li>{item.id}-{item.name}-{item.email}</li>
 ))):(<h1>No user found</h1>)}
    </>
  )
}

export default Filter;

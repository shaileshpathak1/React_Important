import { useState,useEffect } from "react";

function Shop(){
    const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 },
  { id: 4, name: "Keyboard", price: 1500 },
  { id: 5, name: "Mouse", price: 800 },
  { id: 6, name: "Monitor", price: 12000 },
  { id: 7, name: "Speaker", price: 3000 },
  { id: 8, name: "Webcam", price: 2500 }
];

const[cart,setCart]=useState([])

const[subtotal,setTotal]=useState(0)
 
const addtocart=(id)=>{
    
   const product=products.filter((item)=>item.id===id)
   const realproduct=product[0]
   setCart((prev)=>[...prev,{...realproduct,qty:1}
   ] )
}
 
useEffect(()=>{
 const totalamount=cart.reduce((acc,item)=>acc+=item.price*item.qty,0)

setTotal(totalamount);
},[cart])


const lessproduct=(id)=>{
    //setQty(prev=>prev-1)
    setCart((prev)=>prev.map((item)=>item.id===id?{
        ...item,
        qty:item.qty-1,
        
    }:item))
}


const addproduct=(id)=>{
    //setQty(prev=>prev+1)
    setCart((prev)=>prev.map((item)=>item.id===id?{
        ...item,
        qty:item.qty+1,
        
    }:item))
}
return(
    <div>
        <h1>Hi shoppy</h1>
    <div style={{display:"flex",gap:"20px"}}>
    {products.map((item)=>(
        <div key={item.id}>
        <p>{item.name}</p>
        <p>Price:{item.price}</p>
        <button onClick={()=>addtocart(item.id)}>Add to cart</button>
         </div>
    ))}
</div>

<div>
      <h1>Cart</h1>
      <button onClick={()=>setCart([])}>Clear Cart</button>
   {cart.map((item)=>(
    <div key={item.id}>
    <p>{item.name}</p>
    <p>Price:{item.price*item.qty}</p>
    <p>Quantity:<button onClick={()=>lessproduct(item.id)}>-</button> {item.qty} <button onClick={()=>addproduct(item.id)}>+</button></p>
    
    </div>
      
   ))}
    <h1>Subtotal:{subtotal}</h1>
    </div>
    
</div>
)
}
export default Shop
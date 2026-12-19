import React, { useEffect } from 'react'
import{useState} from 'react'
import Card from './Card'
import axios from "axios"
export default function 
() {
    const[data,setData]=useState({pname:'',pprice:'0',pimage:''})
     const[products,setProducts]=useState([])

    const handleChange=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
    }
    const handleSubmit=async()=>{
        try {
          const res =await axios.post("http://localhost:5000/api/add",data)
          console.log(res)
          alert("data added")
        } catch (error) {
          console.log(error)
          alert("data not added")
          
        }
    }
    const fetchData=async()=>{
     try {
      const dt=await axios.get("http://localhost:5000/api/get")
      setProducts(dt.data.Data)
      console.log(dt)
     } catch (error) {
      console.log(error)
      
     }
    }

    useEffect(()=>fetchData,[products])
   
  return (
    <div>
     
        <label > Name:</label>
        <input type="text" placeholder='product name' name='pname' 
        onChange={handleChange} value={data.pname}/>
        <br />
        <label >Price:</label>
        <input type="number" placeholder='price' name='pprice' 
        onChange={handleChange} value={data.pprice}/>
        <br />
         <label >Image:</label>
        <input type="text" placeholder='product image' name='pimage'
        onChange={handleChange}  value={data.pimage}/>
        <br />      
        <button onClick={handleSubmit}>Submit</button>
        

        <div style={{display:'flex',gap:'5px',alignItems:'center',justifyContent:"center"}}>
        {products.map((prod,prods)=>(
          <Card key={prods} name={prod.pname}
         price={prod.pprice} image={prod.pimage} id={prod._id}/>))}
         </div>
          
    </div>
  )
}

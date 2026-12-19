import React from 'react'
import axios from 'axios'

export default function Card({image, name, price,id}) {
    const stl={backgroundColor:'yellow',
        color:'red',
        height:'200px',
        width:'200px',
        border:'5px solid white'}
        const handleDelete=async (idd)=>{
          try {
            const del=await axios.delete(`http://localhost:5000/api/delete/${idd}`)
            console.log(del)
          } catch (error) {
            console.log(error)
          }
        }
  return (
    <div style={stl}>
      <img src={image} alt="" style={{height:'200px',width:'200px'}}/>
      <h3>{name}</h3>
      <h4>${price}</h4>
      <button onClick={()=>handleDelete(id)}>delete</button>
        </div>
  )
}

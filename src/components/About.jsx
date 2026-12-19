import React from 'react'
import {useNavigate} from "react-router-dom"
export default function About(){
const nav=useNavigate(); 
  return (
    <div>About
    <button onClick={()=>nav("/pro")}>product</button>
    <button onClick={()=>nav("/")}>Home</button>
    </div>
  )
}

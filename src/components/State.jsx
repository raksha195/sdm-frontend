import React from 'react'
import { useState,useEffect } from 'react'
export default function State() {
    //const [state,setState]=useState(IN)
    const [text, setText]=useState("MangoDB")
    const[number,setNumber]=useState(0)
    const addNum=()=>{
        setNumber(number+1)
    }
    const divNum=()=>{
        setNumber(number-1)
    }
    const [isDark, setIsDark]=useState(false)
    useEffect(()=>{
        console.log("Hello....this is useEffect")
    },[number,isDark])

  return (
    <div style={{backgroundColor:isDark ? "black":"white"}}>
   <p>{text}</p>
   <button onClick={()=>setText("MERN")}>click</button>
   <br />
    <button onClick={addNum}>+</button>
    <p>{number}</p>
    <button onClick={divNum}>-</button>
    <button onClick={()=>setIsDark(!isDark)}>toggle</button>
    </div>
  )
}

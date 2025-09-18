import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function Counter() {
    const result:any=useSelector(data=>{
        console.log(data);
        
        return data.counter
    })
    const dispatch=useDispatch()
    const increase=()=>{
        dispatch({
            type:"INCREMENT"
        })
    }
    const giam=()=>{
        dispatch({
            type:"GIAM"
        })
    }
  return (
    <div>
      <h1>Bai 3</h1>
      <p>Gia tri Counter: {result.count}</p>
      <button onClick={increase}>Tang</button>
      <button onClick={giam} >Giam</button>
    </div>
  )
}

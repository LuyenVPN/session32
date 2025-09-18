import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function B5() {
  const result = useSelector((state:any) => {
    return state.company
})
  const dispatch = useDispatch()

  const handleChange = () => {
    dispatch({ type: "CHANGE" })
  }

  return (
    <div>
      <h2>{result}</h2>
      <button onClick={handleChange}>Change state</button>
    </div>
  )
}

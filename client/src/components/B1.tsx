import React from 'react'
import { useSelector } from 'react-redux'

export default function B1() {
    const result= useSelector((data:any)=>{
        console.log(data.user);
        return data.profile
    })
    console.log("result",result);
    
    return (
    <div>
      <h3>Thong tin ca nhan</h3>
      <div>Id: {result.id}</div>
      <div>Ho va ten: {result.userName}</div>
      <div>Gioi tinh: {result.gender}</div>
      <div>Ngay sinh: {result.dateBirth}</div>
      <div>Dia chi: {result.address}</div>
    </div>
  )
}

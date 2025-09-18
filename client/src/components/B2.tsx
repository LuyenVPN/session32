import React from 'react'
import { useSelector } from 'react-redux'

export default function B2() {
    const result= useSelector((data:any)=>{
        return data.listUser
    }
    )
  return (
    <div>
      <table border={1} cellPadding={8} cellSpacing={0}>
         <thead>
        <tr>
          <th>Id</th>
          <th>Ten</th>
          <th>Gioi tinh</th>
          <th>Ngay sinh</th>
          <th>Dia chi</th>
          <th>Chuc nang</th>
        </tr>
      </thead>
       <tbody>
        {result.map((user, index) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.userName}</td>
            <td>{user.gender}</td>
            <td>{user.dateBirth}</td>
            <td>{user.address}</td>
            <td>
              <button>Sua</button>
              <button>Xoa</button>
            </td>
          </tr>
        ))}
      </tbody>
      </table>
    </div>
  )
}

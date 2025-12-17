import React from 'react'
import { useSelector } from 'react-redux'
import { Admin } from '../components/Admin'
import { Employee } from '../components/Employee'

export const Dashboard = () => {
  const { user } = useSelector((state) => state.user)

  return (
    <div className='w-[100%]'> 
      {user?.role === "admin" ? (
        <Admin />
      ) : (
        <Employee />
      )}
      
    </div>
  )
}

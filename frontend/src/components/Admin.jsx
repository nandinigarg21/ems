import React from 'react'
import { Createtask } from './Createtask'
import { EmployeeTable } from './EmployeeTable'

export const Admin = () => {
  return (
    <div className='flex gap-20 w-[100%]'>
        <div className='w-[100%]'><Createtask/></div>
        <div className='w-[100%]'> <EmployeeTable/></div>
    </div>
  )
}

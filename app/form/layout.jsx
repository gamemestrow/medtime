import React from 'react'
import FormHeader from '../components/form/FormHeader'

const layout = ({children}) => {
  return (
    <div className='w-full min-h-screen pl-[300] pr-[300]'>
        <FormHeader />
        {children}
    </div>
  )
}

export default layout
import React from 'react'
import ImagesCont from './ImagesCont'

const WelcWork = () => {
  return (
    <section className='w-full h-[80vh] flex flex-row justify-center items-center gap-20 bg-cyan-900 rounded-xl p-10'>
      <div className='w-1/2 h-full text-white flex flex-col justify-center'>
      <h2 className='text-4xl'>Welcome to </h2>
        <h1 className='text-7xl font-bold mb-5'>MedConnect</h1>
        <p className='text-2xl text-gray-200 mt-10'>Because Forgetting is not a good habit.</p>

      </div>
        <ImagesCont w="w-[500px]" h="h-[500px]" />
    </section>
  )
}

export default WelcWork

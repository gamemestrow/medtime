import Link from 'next/link'
import React from 'react'

const Backbtn = () => {
  return (
    <div className='fixed top-20 right-8/10'>
        <Link href='/'>
            <button className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'>
                Back to Dashboard
            </button>
        </Link>
    </div>
  )
}

export default Backbtn
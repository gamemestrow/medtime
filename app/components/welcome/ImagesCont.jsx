import Image from 'next/image'
import React from 'react'
import calenderImg from '../../../public/calender.jpeg'

const ImagesCont = ({w,h}) => {
  return (
    <div className={`${w} ${h}  overflow-hidden `}>
      <Image src={calenderImg} alt='' className=' rounded-3xl brightness-[0.7] bg-linear-to-b from-transparent to-[#0a0a0a]' />
    </div>
  )
}

export default ImagesCont
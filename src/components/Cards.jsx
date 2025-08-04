import React from 'react'
import tog1 from '../assets/tog1.png'

const Cards = (props) => {
  return (
    <>
    <div className='shadow-2xl w-[360px] h-[566px] rounded-2xl'>
        <img className='ml-[16px]  mt-[16px]' src={props.rasm} alt="" />
            <p className='text-[#009AF0] w-[328px] ml-[16px] text-[20px] font-bold'>{props.title}</p>
        <p className='text-[#1E1E1E] ml-[16px]  text-[16px] w-[328px]'>{props.description}</p>
        <button className='ml-[16px] w-[112px] h-[38px] rounded-2xl bg-[#009AF0] text-white mt-6'>Read now</button>
    </div>
    </>
  )
}

export default Cards
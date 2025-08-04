import React from 'react'

const Users = (props) => {
  return (
    <>
            <div className='bg-[#FCF2E5]  w-[638px] h-[1000px] ' >
                <img className='pt-[63px] ml-[48px]' src={props.rasm} alt="" />
                <p className='font-black text-[42px] text-center pt-[87px]'>{props.ismi}</p>
                <p className='text-2xl w-[246px] text-center m-auto mt-[30px]'>{props.role}</p>
            </div>
    </>
  )
}

export default Users
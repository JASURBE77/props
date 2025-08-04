import React from 'react'
const Users2 = (props) => {
    console.log('salom');
    
  return (
    <>
    <div className=''> 
                                <div className='w-[638px] h-[1016px] border-1 p-9 mt-[50px]'>
      <img src={props.rasm} alt="" />
      <h1 className='text-3xl font-bold text-[66px] text-center mt-5'>{props.ismi}</h1>
      <div className='mt-15' >
      <p className='text-2xl w-[246px] text-center m-auto mt-[30px]'>{props.role}</p>
      </div>
    </div>
    </div>
    </>
  )
}

export default Users2   
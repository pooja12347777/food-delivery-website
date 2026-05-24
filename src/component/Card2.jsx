import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux"
import { IncrementQty, RemoveItem ,DecrementQty} from "../redux/cartSlice"


function Card2({name, image,id, price,qty}) {
    let dispatch=useDispatch()
  return (
    <div className='w-full h-[120px] p-2 flex gap-3 shadow-lg flex justify-between '>
      <div className='w-[60%] h-full flex gap-5'>
        <div className='w-[60%] h-full overflow-hidden rounded-lg'>
          <img src={image} alt="" className=' w-full h-full object-cover' />
        </div>
        <div className='w-[40%] h-full flex flex-col gap-5'>
          <div className='text-lg text-gray-700 font-semibold'>{name}</div>
          <div className='w-[110px] h-[50%] bg-slate-200 flex   rounded-lg overflow-hidden shadow-lg font-semibold  border-2 border-green-400 text-xl '>
            <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400 hover:bg-gray-200' onClick={()=>{qty>1?dispatch(DecrementQty(id)):1}}> - </button>
            <span className='w-[30%] h-full bg-slate-200 flex justify-center items-center text-green-400 hover:bg-gray-200'> {qty} </span>
            <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400 hover:bg-gray-200' onClick={()=>{dispatch(IncrementQty(id))}}> + </button>
          </div>
        </div>
      </div>
      <div className='flex flex-col justify-start items-end gap-5'>
        <span className='text-xl text-green-400 font-semibold'>{price}</span>
        <RiDeleteBin6Line className='w-[30px] h-[30px] text-red-400  cursor-pointer' onClick={()=>dispatch(RemoveItem(id))} />
      </div>
    </div>
  )
}

export default Card2
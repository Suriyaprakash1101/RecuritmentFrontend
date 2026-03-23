import React from 'react'
import HeaderFirstPart from './HeaderFirstPart'
import {Award,Building2} from 'lucide-react'
const MainPageLayout = () => {
  return (
    <div className=''>
      <HeaderFirstPart />
       <div className='bg-[#FFFFFFFF] flex gap-3 justify-center items-center font-semibold' style={{height:"7rem"}}>
        <button className='flex gap-2 border border-gray-100 p-3 rounded-md shadow text-[#171A1FFF] text-sm'><Award className='text-amber-200 ' size={20}/><span>Gold Verified HR</span></button>
        <button className='flex gap-2 border border-gray-100 p-3 rounded-md shadow text-[#171A1FFF] text-sm'><Award className='text-orange-300 'size={20}/><span>Bronze Verified HR</span></button>
        <button className='flex gap-2 border border-gray-100 p-3 rounded-md shadow text-[#171A1FFF] text-sm'><Award className='text-slate-200 ' size={20}/><span>Silver Verified HR</span> </button>
        <button className='flex gap-2 border border-gray-100 p-3 rounded-md shadow text-[#171A1FFF] text-sm'><Building2 className='text-[#2563EBFF] ' size={20}/><span>Verified Company</span></button>
       </div>
    </div>
  )
}

export default MainPageLayout

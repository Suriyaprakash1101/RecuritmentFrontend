import React from 'react'
import { Building2 ,ShieldCheck } from 'lucide-react';

const RightPartCard = () => {
  return (
      <div className='w-3/5 border border-gray-200 rounded-md shadow-lg p-6 ' style={{marginTop:"4rem"}}>
        <div className='flex justify-between'>
        <div className='flex gap-3'>
            <Building2 className='text-[#2563EBFF] bg-[#2563EB1A] p-2 rounded-full' size={35}/>
            <div>
             <p className='text-[#171A1FFF] text-base font-bold'>Google India HR</p>
             <p className='text-[#565D6DFF] text-sm font-normal'>Tech Recruitment Team</p>
           </div>
        </div>
        <div className='flex gap-1'>
            <ShieldCheck className='text-[#171A1FFF] mt-1' size={15}/>
            <p className='uppercase'>verified</p>
        </div>
        </div>
        <div className='border border-gray-200 mt-4'></div>
        <div className='my-2'>
            <div className=' border border-gray-100 bg-gray-100 m-2 p-1 my-4 rounded-2xl'></div>
            <div className='w-3/4 border border-gray-100 bg-gray-100 m-2 p-1 my-4 rounded-2xl'></div>
            <div className='w-1/2 border border-gray-100 bg-gray-100 m-2 p-1 my-4 rounded-2xl'></div>
        </div>
        <div className='border border-gray-200 mt-4'></div>
        <div className='flex gap-3 justify-around mt-5'>
            <div className='flex flex-col justify-center items-center w-1/2 rounded-md p-2 bg-[#F1F5FEFF]'>
                <p className='uppercase text-xs text-[#565D6DFF] font-bold'>Response Rate</p>
                <p className='text-[#2563EBFF] font-bold text-xl text-center'>98%</p>
            </div>
            <div className='flex flex-col justify-center items-center w-1/2 rounded-md p-2 bg-[#F3F2FDFF]'>
                <p className='uppercase text-xs text-[#565D6DFF] font-bold'>Time to Hire</p>
                <p className='text-[#4F46E5FF] font-bold text-xl text-center'>14 Days</p>
            </div>
        </div>

      </div>
  )
}

export default RightPartCard

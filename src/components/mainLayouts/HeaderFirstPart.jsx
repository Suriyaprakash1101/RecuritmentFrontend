import React from 'react'
import { Sparkles,ChevronRight,Medal,MapPinCheckInside,SquareCheck   } from 'lucide-react';
import RightPartCard from './RightPartCard';

const HeaderFirstPart = () => {
  return (
    <div className='bg-[#FAFAFBFF]'>
    <div className='w-screen h-screen flex items-center '>
      <div className='part__1 w-1/2 flex justify-center items-center'>
       <div>
       <div className='flex border p-1 px-3 text-xs border-[#2563EB33] w-fit rounded-full bg-[#2563EB0D] my-5'> <Sparkles className='text-amber-500 mt-1' size={10}/> <p className='text-[#2563EBFF]'>The Next-Gen Recruitment Standard</p> </div>
        <div className='text-[60px] text-[#171A1FFF] font-bold '>
            <p className='leading-none'>Where <span className='text-[#2563EBFF]'>Trust</span>  Meets</p>
            <p className='leading-none'>Opportunity</p>
        </div>
        <div className='text-[#565D6DFF] font-normal text-xl my-5'>
           <p>The first recruitment platform that verifies employers, not</p> <p>just candidates. Say goodbye to fake HR scams and</p> <p> generic job boards. Get hired with absolute certainty.</p>
        </div>
        <div className='flex gap-3'>
            <button className='bg-[#2563EBFF] hover:opacity-90 rounded-md p-2 text-[#FFFFFF] font-normal flex items-center cursor-pointer'>Find Jobs <ChevronRight className='mt-1' size={15} /> </button>
            <button className='cursor-pointer p-2 rounded-md text-[#2563EBFF] font-normal border border-[#2563EBFF]'>Post Jobs</button>

        </div>
        </div>
      </div>
      
      <div className='part__2 w-1/2 flex justify-center items-center mt-5'>
        <RightPartCard/>
      </div>
    </div>
    {/* <div className='border w-1/2 flex justify-center'></div> */}
    <div className=' w-1/2 flex justify-center gap-3 -ml-2'>

        <p className='flex text-[#171A1FFF]'><Medal className='text-amber-200 mt-1' size={20}/>10,000+ Verified Jobs</p>
        <p className='flex text-[#171A1FFF]'><SquareCheck className='text-green-500 mt-1'size={20} />5000+ Companies</p>
        <p className='flex text-[#171A1FFF]'><MapPinCheckInside className='text-blue-400 mt-1' size={20}/>Zero Fake HR Profiles</p>
    </div>

   
    </div>
  )
}

export default HeaderFirstPart

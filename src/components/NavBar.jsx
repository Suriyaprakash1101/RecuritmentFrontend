import React from 'react'
import Logo1 from '../assets/Logo1.png'
import { useNavigate } from 'react-router-dom'
const NavBar = () => {
  const navigate = useNavigate();
  const handleSignUp=()=>{
    console.log("Click the signup button")
    navigate("/signup");
  }
  return (
       <div className='flex justify-around py-4 border border-b-gray-300 shadow-md'>
            
        <div className='flex gap-[50px]'>
            
            <div className='flex text-[20px] font-semibold text-[#2563EBFF]'>
              <img src={Logo1} alt="Logo" className='px-2'/>
              TrustHire
              </div>
            <ul className='flex text-[#171A1FFF] text-sm gap-9 font-medium mt-[6px]'>
            <li className='whitespace-nowrap'>For Candidates</li>
            <li className='whitespace-nowrap'>For Employers</li>
            <li>Pricing</li>
            <li>Resources</li>
            </ul>
        </div>
         <div className='flex text-sm gap-5'>
          <button className='text-[#565D6DFF]'>Login</button>
          <button className='bg-[#2563EBFF] rounded-md p-2 text-[#FFFFFF]' onClick={handleSignUp}>Sign up</button>
       </div>
       </div>
      
  )
}

export default NavBar

import React, { useEffect, useState } from 'react'
import { Building2 } from 'lucide-react';

const HRSignUpForm = () => {
  const [currStep, setCurrStep] = useState(2);
  const steps = [
    { id: 1, label: "Company Details" },
    { id: 2, label: "Personal Info" },
    { id: 3, label: "Verification" }
  ];
  const [formData,setFormData] = useState({});
  useEffect(()=>{
    const obj = {
      companyName:"",
      brandBame:"",
      registrationNumber:"",
      countryRegistration:"",
      countryEmail:"",
      companySize:0,
      companyWebsite:"",
      primaryIndustry:"",
      hrName:"",
      hrEmail:"",
      hrMobile:"",
      password:"",
      confirmPassword:"",
      isVerified:false

    };
    setFormData(obj);
  },[])

  const compayDoesnotExist = ()=>{
    return
    <>

    </>
  }

  const validateCompanyDetails = ()=>{
      if(!validateEmail(formData.countryEmail) || !companyExist(formData) ){

      }
  }
  const companyExist = (formData)=>{

  }
  const validateEmail=(email)=>{
      const arr = email.spilt('@');
      if(arr.length >= 3 && arr.length ===0){
        return false;
      }
      const local = arr[0];
      const domain = arr[1];
      if(local.length === 0 || domain.length === 0){
        return false;
      }
      const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return regex.test(email);
  }
  return (
    <div className='bg-gray-100 flex flex-col justify-center items-center h-svh'>
      <div className='flex flex-row items-center mb-7 mt-7'>
        {
          steps.map((step, index) => (
            <div key={step.id} className='flex items-center'>
              <div className='flex flex-col items-center gap-1.5'>
                <div  className={`h-10 w-10 rounded-full border-2 flex items-center justify-center font-semibold text-sm transition-all duration-300
                ${currStep === step.id
                  ? 'bg-[#2563EB] border-[#2563EB] text-white'
                  : currStep > step.id
                  ? 'bg-[#2563EB] border-[#2563EB] text-white opacity-60'
                  : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  {currStep > step.id ? "✓" : step.id}
                </div>
                <span className={`text-xs font-medium whitespace-nowrap transition-colors duration-300
                ${currStep === step.id ? 'text-[#2563EB]' : 'text-gray-400'}`}>
                  {currStep > step.id ? "" : step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-0.5 w-16 mx-2 mb-5 transition-colors duration-300
                  ${currStep > step.id ? 'bg-[#2563EB]' : 'bg-gray-300'}`}
                />
              )}
            </div>
          ))
        }
      </div>
      {currStep === 1 &&<div className='flex flex-row justify-center bg-white w-1/2 lg:w-1/3 sm:w-2/3 p-3.5 rounded-xl h-fit border-t-4 border-t-[#2563EB]'>
        <div>
          <div className='flex gap-2.5 mt-4'>
            <Building2 className='text-[#2563EB]' />
            <p className='font-bold text-[#2563EB]'>REGISTRATION PHASE 1</p>
          </div>
          <div className='mt-4 mb-6.5'>
            <p className='font-bold text-3xl'>Company Details</p>
            <p className='font-light'>Provide your official corporate information to begin the verification process.</p>
          </div>
          <div>
            <div className='flex flex-col gap-4.5 sm:flex-row'>
              <div className='flex flex-col gap-2 mb-4.5'>
                <label htmlFor="companyName" className='font-bold mr-3'>Legal Company Name</label>
                <input type="text" name="companyName" id="" placeholder='XYZ Corporation Ltd.' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors' />
              </div>
              <div className='flex flex-col gap-2 mb-4.5'>
                <label htmlFor="brandName" className='font-bold'>Brand Name <span>(Optional)</span></label>
                <input type="text" name="brandName" id="" placeholder='XYZ Company.' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors' />
              </div>

            </div>
            <div className='flex flex-col gap-2 mb-4.5'>
              <label htmlFor="registerNumber" className='font-bold'>Registration Number</label>
              <input type="text" placeholder='CRN-982-1234-A' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors' />
            </div>
            <div className='flex flex-col sm:flex-row gap-3'>
              <div className='flex flex-col gap-2 mb-2.5'>
                <label htmlFor="country" className='font-bold mr-3'>Country of Registration</label>
                <input type="text" placeholder='e.g India' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors' />
              </div>
              <div className='flex flex-col gap-2 mb-4.5'>
                <label htmlFor="size" className='font-bold'>Company Size</label>
                <input type="number" placeholder='Number of employees' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors' />
              </div>
            </div>
            <div className='flex flex-col gap-2 mb-4.5'>
              <label htmlFor="website" className='font-bold'>Company Website</label>
              <input type="text" placeholder='https://www.yourcompany.com' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors' />
            </div>
            <div className='flex flex-col gap-2 mb-4.5'>
              <label htmlFor="industry" className='font-bold'>Primary Industry</label>
              <select className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors'>
                <option value="Software Development">Software Development</option>
                <option value="Customer Support">Customer Support</option>
                <option value="Digital marketing">Digital Marketing</option>
                <option value="SEO optimization">SEO Optimization</option>
              </select>
            </div>
            <div className='flex justify-end mt-2.5 mb-2.5'>

              <button className='text-center border-2 border-orange-600 hover:outline-none hover:bg-orange-600 hover:text-white transition-colors p-2 rounded-xl active:scale-90 ' >Continue to Personal Details<span>{">"}</span></button>
            </div>
          </div>
        </div>
   
      </div>
      }
      {
        currStep == 2 && 
        <div className='w-1/2 md:w-1/4 p-5 border-2 border-gray-200 rounded-3xl'>
          <div className='flex flex-col gap-1 mb-2.5'>
            <label htmlFor="name">Full Name</label>
            <input type="text" placeholder='Enter your full name' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors' />
          </div>
          <div className='flex flex-col gap-1 mb-2.5'>
            <label htmlFor="name">Email Address</label>
            <input type="text" placeholder='Enter your Email address' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors'/>
          </div>
          <div className='flex flex-col gap-1 mb-2.5'>
            <label htmlFor="name">Mobile Number</label>
            <input type="text" placeholder='Enter your Mobile Number' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors'/>
          </div>
          <div className='flex flex-col gap-1 mb-2.5'>
            <label htmlFor="name">Password</label>
            <input type="password" placeholder='Enter your Password' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors'/>
          </div>
          <div className='flex flex-col gap-1 mb-2.5'>
            <label htmlFor="name">Confirm Password</label>
            <input type="password" placeholder='Re-enter your password' className='border-2 border-gray-300 rounded-sm px-2 focus:outline-none focus:border-[#2563EB] transition-colors'/>
          </div>
          <div className='flex gap-2 mt-6'>
            <button className='text-center border-2 border-orange-500 w-full rounded-2xl hover:bg-amber-500 hover:text-white transition-colors active:scale-95 p-1.5'>Back</button>
            <button className='text-center border-2 border-orange-500 w-full rounded-2xl hover:bg-amber-500 hover:text-white transition-colors active:scale-95 p-1.5'>Next</button>
          </div>
          
        </div>
      }
    </div>
  )
}

export default HRSignUpForm

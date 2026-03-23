import React from 'react'
import {User, BadgeCheck,Building, Building2,Shield,Search,Send} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
const SignUp = () => {
    const navigate = useNavigate();
    const handleCandidateNavigate=()=>{
        navigate('/candidateSignup')
    }
    const handleHRNavigate=()=>{
        navigate('/hrSignUp')
    }
  return (
    <div className='bg-gray-100 h-vh'>
        <div className='text-center pt-4 mb-15'>
            <h1 className='font-bold text-3xl'>Join as a ....</h1>
            <p>Choose how you want to use TrustHire to unlock your potential.</p>
        </div>
        <div className='flex flex-col md:flex-row lg:flex-row justify-center sm:gap-2 md:gap-4 lg:gap-6 mb-25 px-12 md:px-37 sm:px-37'>
            <div className='w-full md:w-96 max-w-md border-amber-50 bg-white p-5 rounded-2xl'>
                <div className='flex justify-center h-12 w-12 bg-gray-50 m-auto'>
                    <User className='text-[#2563EBFF] mt-2'/>
                </div>
                
                <div className='flex flex-col justify-center items-center mt-5 mb-5'>
                    <h1 className='font-bold'>I'm a Candidate</h1>
                    <p className='font-light'>Looking for my next career opportunity</p>
                </div>
                <div className='flex flex-col gap-2 mb-5'>
                    <div className='flex gap-2'>
                        <BadgeCheck className='text-[#2563EBFF]'/>
                        <p>Browse premium job listings</p>
                    </div>
                    <div className='flex gap-2'>
                        <BadgeCheck className='text-[#2563EBFF]'/>
                        <p>Take industry-standard assessments</p>
                    </div>
                    <div className='flex gap-2'>
                        <BadgeCheck className='text-[#2563EBFF]'/>
                        <p>Track applications in real-time</p>
                    </div>
                </div>
                <div className='flex justify-center'>
                    <button className='border-2 border-[#2563EBFF] rounded-4xl p-2' onClick={handleCandidateNavigate}>Continue as Candidate</button>
                </div>
                
            </div>
            <div className='w-full md:w-96 max-w-md border-amber-50 bg-white p-5 rounded-2xl'>
                <div className='flex justify-center h-12 w-12 bg-gray-50 m-auto'>
                    <Building2 className='text-[#2563EBFF] mt-2'/>
                </div>
                
                <div className='flex flex-col justify-center items-center mt-5 mb-5'>
                    <h1 className='font-bold'>I'm an HR Professional</h1>
                    <p className='font-light'>Hiring top talent for my organization</p>
                </div>
                <div className='flex flex-col gap-2 mb-5'>
                    <div className='flex gap-2'>
                        <BadgeCheck className='text-[#2563EBFF]'/>
                        <p>Post unlimited job openings</p>
                    </div>
                    <div className='flex gap-2'>
                        <BadgeCheck className='text-[#2563EBFF]'/>
                        <p>Review AI-vetted candidates</p>
                    </div>
                    <div className='flex gap-2'>
                        <BadgeCheck className='text-[#2563EBFF]'/>
                        <p>Directly send offer letters</p>
                    </div>
                </div>

                <div className='flex justify-center'>
                    <button className='border-2 border-[#2563EBFF] rounded-4xl p-2'onClick={handleHRNavigate}>Continue as HR</button>
                </div>
            </div>
        </div>
        <div className='flex justify-center'>
            <p>Already have an account? <span className='text-[#2563EBFF]'>Sign in</span></p>
        </div>

        <div className='flex  flex-wrap flex-row sm:gap-2 md:gap-4 lg:gap-6 justify-center mt-5 pb-5'>
            <div className='flex gap-1'>
                <Shield className='text-gray-400'/>
                <p className='text-gray-400'>Secure Verification</p>
            </div>
            <div className='flex gap-1'>
                <Search className='text-gray-400'/>
                <p className='text-gray-400'>Smart Matchmaking</p>
            </div>
            <div className='flex gap-1'>
                <Send className='text-gray-400'/>
                <p className='text-gray-400'>Direct Communication</p>
            </div>
        </div>
      
    </div>
  )
}

export default SignUp

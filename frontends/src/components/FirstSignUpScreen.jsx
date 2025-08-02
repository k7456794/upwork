import React, { useState } from 'react'
import { FaUserCheck } from "react-icons/fa"
import Radio from '@mui/material/Radio'
const FirstSignUpScreen = () => {
    const [role,setRole] = useState('')
  return (
    <>
        <div className="flex py-6 px-6 ">
            <img src="./svgs/logo.svg" width={82} alt="" />
           
        </div>
        <div className="flex gap-8 justify-center items-center flex-col mx-auto w-[90%] sm:w-[70%] md:w-[60%] lg:w-[50%] xl:w-[40%]">
             <h1 className='text-4xl mt-6'>Join as a client or freelancer</h1>

             <div className="flex gap-5">
                <button onClick={(e) => setRole('client')} className={`border hover:bg-[#F9F9F9] active:scale-95 ${role == 'client' && 'bg-gray-100'} border-gray-500 rounded-md p-3 mt-5`}>
                    <div className="flex justify-between items-center">
                        <FaUserCheck size={30}/>
                   <Radio
                   checked = {role == 'client'}
                   value={role}
                   onChange={(e) => setRole('client')}
                     name='role'
                    sx={{
                        '& .MuiSvgIcon-root': {
                        fontSize: 28,
                    },
                }}
            />
                
                    </div>
                    <h3 className="text-2xl font-semibold">
                    
                    I'm a client, hiring for a project
                </h3>
                </button>
                  <button onClick={(e) => setRole('freelancer')} className={`border hover:bg-[#F9F9F9] active:scale-95 ${role == 'freelancer' && 'bg-gray-100'} border-gray-500 rounded-md p-3 mt-5 `}>
                    <div className="flex justify-between items-center">
                        <FaUserCheck size={30}/>
                   <Radio
                   checked = {role == 'freelancer'}
                     value={role}
                     onChange={ (e) => setRole('freelancer')}
                     name='role'
                    sx={{
                        '& .MuiSvgIcon-root': {
                        fontSize: 28,
                    },
                }}
            />
                
                    </div>
                    <h3 className="text-2xl font-semibold">
                    I'm a freelancer, looking for work
                </h3>
                </button>
             </div>
             <button disabled={!role} className={` ${role ? 'bg-green-500 text-white cursor-pointer' : 'bg-gray-300 text-black cursor-not-allowed'} px-5 py-2 rounded-md font-semibold mt-3`}>
                {role == '' ? 'Create Account' : role == 'client' ? 'Join as a Client' : 'Apply as a Freelancer'}
             </button>
        </div>
    
    </>
  )
}

export default FirstSignUpScreen
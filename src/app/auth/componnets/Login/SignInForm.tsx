
import Link from 'next/link'
import React, { SetStateAction } from 'react'

function SignInForm({setIsLogin} : {setIsLogin : React.Dispatch<SetStateAction<boolean>>}) {




  return (
    <div className='min-h-screen flex justify-center items-center '>
        <div className='-mt-20 p-10 border-2 rounded-md shadow-xl'>

            <div className='flex gap-8 flex-col justify-center items-center '>

                <div>
                    <div className='font-medium text-[18px]'>
                        <label htmlFor="email">Email Id</label>
                    </div>
                    <div>
                        <input type="email" name='emailId' required  placeholder='jhon@gmail.com' id='email' className='border border-zinc-600 rounded-md p-1 pl-2 focus:border-2 focus:outline-none focus:border-black'/>
                    </div>
                </div> 

                <div>
                
                    <div className='font-medium text-[18px]'>
                        <label htmlFor="p">Password</label>
                    </div>
                    <div>
                        <input type="password" name='password' required className='border border-zinc-600 rounded-md p-1 pl-2 focus:border-2 focus:outline-none focus:border-black' placeholder='jhon@123' id='p' />
                    </div>
                </div>

                <div className='bg-black/80 w-full p-2 rounded-4xl text-white text-center font-semibold text-[18px] hover:bg-black transition-all duration-300 ease-in cursor-pointer'>
                    <input type="submit" name="login" id="login" value="Login" />
                    
                </div>
                <p className='text-[13px] -mt-6'>New here? <span onClick={()=>(setIsLogin((prev)=>(!prev)))} className='text-blue-500 underline cursor-pointer'>register now</span></p>

                

            </div>
        </div>
    </div>
  )
}

export default SignInForm

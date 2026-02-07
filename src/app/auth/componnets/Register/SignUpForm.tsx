import React, {SetStateAction} from 'react'

function SignUpForm({setIsLogin} : {setIsLogin : React.Dispatch<SetStateAction<boolean>>}) {
  return (
    <div className='min-h-screen flex justify-center items-center '>
        <div className='-mt-20 p-10 border-2 rounded-md shadow-xl'>

            <div className='flex gap-8 flex-col justify-center items-center '>

                <div>
                    <div className='font-medium text-[18px]'>
                        <label htmlFor="email">Email Id</label>
                    </div>
                    <div>
                        <input name='emailId' type="email" required  placeholder='jhon@gmail.com' id='email' className='border border-zinc-600 rounded-md p-1 pl-2 focus:border-2 focus:outline-none focus:border-black'/>
                    </div>
                </div> 

                {/* <div>
                
                    <div className='font-medium text-[18px]'>
                        <label htmlFor="phone">Phone Number</label>
                    </div>
                    <div>
                        <input name="phoneNumber" type="text" required className='border border-zinc-600 rounded-md p-1 pl-2 focus:border-2 focus:outline-none focus:border-black' placeholder='jhon@123' id='phone' />
                    </div>
                </div> */}


                <div>
                
                    <div className='font-medium text-[18px]'>
                        <label htmlFor="p">Password</label>
                    </div>
                    <div>
                        <input name="password" type="password" required className='border border-zinc-600 rounded-md p-1 pl-2 focus:border-2 focus:outline-none focus:border-black' placeholder='jhon@123' id='p' />
                    </div>
                </div>

                <div>
                
                    <div className='font-medium text-[18px]'>
                        <label htmlFor="cp">Confirm Password</label>
                    </div>
                    <div>
                        <input name='confirm-password' type="password" required className='border border-zinc-600 rounded-md p-1 pl-2 focus:border-2 focus:outline-none focus:border-black' placeholder='jhon@123' id='cp' />
                    </div>

                </div>

                <div className='bg-black/80 w-full p-2 rounded-4xl text-white text-center font-semibold text-[18px] hover:bg-black transition-all duration-300 ease-in cursor-pointer'>
                    <input type="submit" name="register" id="register" value="Register" />
                </div>

               <p className='text-[13px] -mt-6'>Old here? <span onClick={()=>(setIsLogin((prev)=>(!prev)))} className='text-blue-500 underline cursor-pointer'>login now</span></p>

            </div>
        </div>
    </div>
  )
}

export default SignUpForm

import React, { useState } from 'react'
import { Icon } from '@iconify/react'
import Man from '../../assets/images/man.png';
function Login() {
   const [showPassword,setshowPassword] = useState(false);
  return (
    <div className="flex bg-[#f8f6f5] justify-center items-center p-4 min-h-screen">
    <div className="flex max-w-6xl w-full bg-white rounded-2xl overflow-hidden">
        {/* login form */}
        <div className="flex flex-1 flex-col justify-between p-6 shadow-xl sm:p-12 lg:p-16">
          <h2 className="text-3xl font-bold mb-8 text-center">  Welcome Back!! </h2>
         <form className="space-y-5">
                   {/*email*/}
                 <div className="relative pt-4 ">
               <label htmlFor="email" className="absolute top-1 left-8 px-1 text-sm font-medium text-gray-500 bg-white z-10">
                                         Email Address</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Icon icon="material-symbols:mail" width="20" height="20" />
                    </span><input type="email"  id="email"  className="w-full border border-gray-300 rounded-full px-12 py-3 focus:outline-none focus:border-blue-500" placeholder="Enter your  email" autoComplete="off"/>
                        </div>  
                        </div>
                          {/*password*/}
                 <div className="relative pt-4">
               <label htmlFor="password" className="absolute top-1 left-8 px-1 text-sm font-medium text-gray-500 bg-white z-10">
                                         Password</label>
              <div className="relative  ">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                 <Icon icon="mdi:password-outline" width="20" height="20" />
                    </span><input type={ showPassword ? "text" : "password"}  id="password"  className="w-full border border-gray-300 rounded-full px-12 py-3 focus:outline-none focus:border-blue-500" placeholder="Enter your  password" autoComplete="off"/>
                          <span className='absolute right-4 top-1  cursor-pointer transform translate-y-1/2 text-grey-400 '
                            onClick={() => setshowPassword(!showPassword)}>
                              {showPassword ? (<Icon icon="mdi:eye" width="20" height="20"/>): (<Icon icon="ant-design:eye-invisible-filled" width="20" height="20"/>) }
                              </span>
                        </div>  
                        </div>
                              {/* forgot password link*/}
                                <div className='text-right'>
                                    <a href='#' className='text-sm text-grey-500  hover:text-orange-500'>
                                      Forgot Password?
                                    </a>
                                </div>
                                {/* login button */}
                                  <button className='bg-[#fad3b9] w-full text-gray-900 rounded-full py-3 font-semibold hover:bg-[#f7b88d] transition duration-300 cursor-pointer'>
                                     Login
                                  </button>
                           </form>
                               {/*- divider*/}
                                     <div className='flex items-center mt-4'>
                                         <div className='flex-grow  border-t border-gray-300'></div>
                                           <span className=' flex-shrink mx-4 text-gray-500 text-sm'>- OR -</span>
                                          <div className='flex-grow border-t border-gray-300'></div>
                                     </div>
                                         {/* social icon*/}
                                           <div className='flex justify-center space-x-6 mt-8'>
                                                  {/*1*/}
                                              <a href='#' className='p-3 border border-gray-300 rounded-full text-xl'>
                                                 <Icon icon="logos:facebook" width="16" height="16" 
                                                 className='text-yellow-500 text-xl  transform hover:scale-130 transition duration-300' />
                                              </a>
                                                       {/*2*/}
                                              <a href='#' className='p-3 border border-gray-300 rounded-full text-xl'>
                                                 <Icon icon="mdi:github" width="16" height="16" 
                                                 className='text-black text-xl  transform hover:scale-130 transition duration-300' />
                                              </a>
                                                          {/*3*/}
                                              <a href='#' className='p-3 border border-gray-300 rounded-full text-xl'>
                                                 <Icon icon="material-icon-theme:google" width="16" height="16" 
                                                 className='text-yellow-500 text-xl  transform hover:scale-130 transition duration-300' />
                                              </a>
                                           </div>
                                            {/*sign up link */}
                                      <div className='text-center text-sm text-gray-600 mt-8'>
                                        Don't have an account?{""}
                                          <a href="#"
                                          className='text-orange-500 font-semibold hover:underline'>Sign up
                                                </a>
                                            </div>
                                        
                                           



                                 </div>
                                   {/* image setup */}
                            <div className="hidden lg:flex lg:w-1/2 bg-white p-8 relative items center justify-center">
                               <div className='absolute top-30 w-3/5 h-full bg-[#fbe7da]c rounded-tl-full rounded-tr-full'></div>
                                 <img src={Man} alt='' className='relative z-10 w-full h-auto max-w-sm object-contain'/>
                              </div>
                               </div>
                               </div>
  )
}

export default Login

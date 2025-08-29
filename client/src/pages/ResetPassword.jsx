import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Navigate, useNavigate } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const ResetPassword = () => {

  const{backendUrl} = useContext(AppContent)
  axios.defaults.withCredentials = true; // cookie sending with below req..

  const navigate = useNavigate()
  const [email, setEmail] =useState('')
  const [newPassword, setNewPassword] = useState('')
  const [isEmailSent, setIsEmailSent] = useState('')
  const [otp, setOtp] = useState(0)
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false)

  const inputRefs = React.useRef([]);

  const handleInput = (e, index) => {
    if(e.target.value.length > 0 && index < inputRefs.current.length - 1){
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (e, index) =>{
    if(e.key === 'Backspace' && index > 0 && !e.target.value){
      inputRefs.current[index - 1].focus()
    }
  }

  const handlePaste = (e) =>{
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if(inputRefs.current[index]){
        inputRefs.current[index].value = char; 
      }
    })
  }

  const onSubmitEmail = async(e) =>{
    e.preventDefault();
    try {
      const {data} = await axios.post(backendUrl + '/api/auth/send-reset-otp', {email})
      
      data.success ? toast.success(data.message) : toast.error(data.message)
      data.success && setIsEmailSent(true)

    } catch (error) {
      toast.error("Send Email Error:", error.message);
    }
  }

  const onSubmitOtp = async(e) =>{
    e.preventDefault();
    const otpArray = inputRefs.current.map(e => e.value);
    setOtp(otpArray.join(''))
    setIsOtpSubmitted(true)
  }

  const onSubmitNewPassword = async(e) =>{
    e.preventDefault();
    try {
      const {data} = await axios.post(backendUrl + '/api/auth/reset-password', {email, otp, newPassword})
      data.success ? toast.success(data.message) : toast.error(data.message)
      data.success && navigate('/login')
    } catch (error) {
      toast.error("New Password Error:", error.message);
    }
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-400 to-purple-400'>
      <img src={assets.logo} alt="" onClick={() => navigate('/')}
        className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'/>
      {/* email input form */} 

      {!isEmailSent &&
      <form  onSubmit={onSubmitEmail}
        className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm' 
        action="">
          <h1 className='text-white text-2xl text-center font-semibold mb-4'>Reset Password</h1>
          <p className='text-indigo-300 text-center mb-6'>Enter your registered email id.</p>
          <div className='flex items-center gap-3 w-full px-5 py-2.5 mb-6 rounded-full bg-[#333A5C]'>
            <img src={assets.mail_icon} alt="" className='w-3 h-3' />
            <input type="email" placeholder='Email id' className='bg-transparent text-white outline-none' 
              value={email} onChange={(e) => setEmail(e.target.value)} required/>
          </div>
          <button className='w-full text-white py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 mt-3'>Submit</button>  
      </form>  
      }
      
      {/*OTP input form */}
      {isEmailSent && !isOtpSubmitted &&
      <form
        onSubmit={onSubmitOtp}
        className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'
        action="">
          <h1 className='text-white text-2xl font-semibold text-center mb-4'>Reset Password OTP</h1>
          <p className='text-center mb-6 text-indigo-300'>Enter the 6-digit code sent to your email id.</p>
          <div className='flex items-center justify-between mb-8' onPaste={handlePaste}>
            {Array(6).fill(0).map((_, index) => (
              <input type="text" maxLength='1' key={index} required 
              className='w-12 h-12 bg-[#333A5C] text-white text-center text-2xl rounded-md'
              ref={el => inputRefs.current[index] = el}
              onInput={(e) => handleInput(e, index)}
              // onChange={e => {
              //   if(e.target.value && index < 5){
              //     inputRefs.current[index + 1].focus()
              //   }
              //   if(!e.target.value && index > 0){
              //     inputRefs.current[index - 1].focus()
              //   }
              // }}
              onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
          </div>
          <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>Submit</button>
      </form>
      }

      {/* enter new password */}
      {isOtpSubmitted && isEmailSent &&
      <form onSubmit={onSubmitNewPassword}
        className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm' 
        action="">
          <h1 className='text-white text-2xl text-center font-semibold mb-4'>New Password</h1>
          <p className='text-indigo-300 text-center mb-6'>Enter the new password below</p>
          <div className='flex items-center gap-3 w-full px-5 py-2.5 mb-6 rounded-full bg-[#333A5C]'>
            <img src={assets.lock_icon} alt="" className='w-3 h-3' />
            <input type="password" placeholder='Password' className='bg-transparent text-white outline-none' 
              value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required/>
          </div>
          <button className='w-full text-white py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 mt-3'>Submit</button>  
      </form>
      }
    </div>
  )
}

export default ResetPassword

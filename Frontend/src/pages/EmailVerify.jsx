import React, { useContext, useEffect } from 'react'
import { assets } from '../assets/assets';
import axios from 'axios'
import { AppContent } from '../context/AppContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const EmailVerify = () => {


  const {backendUrl, isLoggedin, userData, getUserData} = useContext(AppContent)
  const navigate = useNavigate();
  const inputRefs = React.useRef([])
  
  const handleInput = (e, index)=>{
    if(e.target.value.length > 0 && index < inputRefs.current.length - 1){
      inputRefs.current[index + 1].focus();
    }
  }

  const handleKeyDown = (e, index) =>{
    if(e.key === 'Backspace' && e.target.value === '' && index > 0){
      inputRefs.current[index - 1].focus();
    }
  }

  const handlePaste = (e)=>{
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index)=>{
      if(inputRefs.current[index]){
        inputRefs.current[index].value = char;
      }
    })
  }

  const onSubmitHandler = async (e) =>{
    try{
      e.preventDefault();
      const otpArray = inputRefs.current.map(e => e.value)
      const otp = otpArray.join('')
      const {data} = await axios.post(backendUrl + '/api/auth/verify-account', {otp}, { withCredentials: true });
      if(data.success){
        toast.success(data.message)
        getUserData()
        navigate('/')
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
  if (isLoggedin && userData?.isAccountVerified) {
    navigate('/');
  }
}, [isLoggedin, userData, navigate]);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-purple-50 to-pink-50 px-6">

      <img
        src={assets.authnexusLogo}
        alt="AuthNexus"
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 sm:left-16 w-28 sm:w-32 cursor-pointer hover:scale-105 transition-all duration-300"
      />

      <form onSubmit={onSubmitHandler}
      className="bg-white w-full max-w-md rounded-3xl shadow-2xl border-purple-100 px-8 py-10 text-center">

        <img
            src={assets.emailVerifyLogo}
            alt="Email Verify"
            className="w-20 mx-auto mb-5"
            />
        <h1 className="text-3xl font-bold text-gray-900">
          Verify Email
        </h1>

        <p className="text-gray-500 mt-3 mb-8 text-sm">
          Enter the 6-digit verification code sent to your email address.
        </p>
        <div className='flex justify-center gap-3 mb-8' onPaste={handlePaste}>
          {Array(6).fill(0).map((_, index)=>(
            <input type= "text" maxLength='1' key={index} required
            className='w-12 h-14 text-center text-xl font-semibold border border-gray-300 rounded-lg outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-300 transition-all duration-200'
            ref={e => inputRefs.current[index] = e}
            onInput={(e) => handleInput(e, index)}
            onKeyDown={(e)=> handleKeyDown(e, index)}/> 
          ))}
        </div>
          <button className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-lg hover:opacity-90 hover:shadow-lg transition-all duration-300">
             Verify Email
          </button>
      </form>

    </div>
  )
}

export default EmailVerify
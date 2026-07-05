import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const ResetPassword = () => {

  const { backendUrl } = useContext(AppContent)

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false)

  const inputRefs = React.useRef([])

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus()
    }
  }

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('')

    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char
      }
    })
  }

  const onSubmitEmail = async (e) => {
    e.preventDefault()

    try {
      const { data } = await axios.post(
        backendUrl + '/api/auth/send-reset-otp',
        { email },
        { withCredentials: true }
      )

      if (data.success) {
        toast.success(data.message)
        setIsEmailSent(true)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }

  
const onSubmitOTP = async (e)=>{
  e.preventDefault();
  const otpArray = inputRefs.current.map(e => e.value)
  setOtp(otpArray.join(''))
  setIsOtpSubmitted(true)
}

const onSubmitNewPassword = async (e) =>{
  e.preventDefault();
  try {
    const {data} = await axios.post(backendUrl + '/api/auth/reset-password',
      {email, otp, newPassword}, { withCredentials: true })
    data.success ? toast.success(data.message) : toast.error(data.message)
    data.success && navigate('/login')
  } catch (error) {
    toast.error(error.message)
  }
}

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-purple-50 to-pink-50 px-6">

      <img
        src={assets.authnexusLogo}
        alt="AuthNexus"
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 sm:left-16 w-28 sm:w-32 cursor-pointer hover:scale-105 transition-all duration-300"
      />

      {/* EMAIL */}

      {!isEmailSent && (

        <form
          onSubmit={onSubmitEmail}
          className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-purple-100 px-8 py-10 text-center">

            <img
              src={assets.resetPasswordLogo}
              alt="Reset Password"
              className="w-24 mx-auto mb-5"
             />

          <h1 className="text-3xl font-bold text-gray-900">
            Reset Password
          </h1>

          <p className="text-gray-500 mt-3 mb-8 text-sm">
            Enter your registered email address.
          </p>

          <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 mb-6">

            <img
              src={assets.emailLogo}
              alt=""
              className="w-5 mr-3"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full outline-none bg-transparent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <button
            className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-lg hover:opacity-90 hover:shadow-lg transition-all duration-300"
          >
            Submit
          </button>

        </form>

      )}

      {/* OTP */}

      {!isOtpSubmitted && isEmailSent && (

        <form
          onSubmit={onSubmitOTP}
          className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-purple-100 px-8 py-10 text-center">
            <img
              src={assets.resetPasswordLogo}
              alt="Reset Password"
              className="w-24 mx-auto mb-5"
            />

          <h1 className="text-3xl font-bold text-gray-900">
            Reset Password
          </h1>

          <p className="text-gray-500 mt-3 mb-8 text-sm">
            Enter the 6-digit verification code sent to your email address.
          </p>

          <div
            className="flex justify-center gap-3 mb-8"
            onPaste={handlePaste}
          >

            {Array(6).fill(0).map((_, index) => (

              <input
                key={index}
                type="text"
                maxLength="1"
                required
                className="w-12 h-14 text-center text-xl font-semibold border border-gray-300 rounded-lg outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-300 transition-all duration-200"
                ref={(e) => inputRefs.current[index] = e}
                onInput={(e) => handleInput(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />

            ))}

          </div>

          <button
            className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-lg hover:opacity-90 hover:shadow-lg transition-all duration-300"
          >
            Submit
          </button>

        </form>

      )}

      {/* NEW PASSWORD */}

      {isOtpSubmitted && isEmailSent && (

        <form onSubmit={onSubmitNewPassword}
          className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-purple-100 px-8 py-10 text-center">

            <img
              src={assets.resetPasswordLogo}
              alt="Reset Password"
              className="w-24 mx-auto mb-5"
            />

          <h1 className="text-3xl font-bold text-gray-900">
            Reset Password
          </h1>

          <p className="text-gray-500 mt-3 mb-8 text-sm">
            Enter your new password below.
          </p>

          <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 mb-6">

            <img
              src={assets.lockLogo}
              alt=""
              className="w-5 mr-3"
            />

            <input
              type="password"
              placeholder="New Password"
              className="w-full outline-none bg-transparent"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />

          </div>

          <button
            className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-lg hover:opacity-90 hover:shadow-lg transition-all duration-300"
          >
            Reset Password
          </button>

        </form>

      )}

    </div>
  )
}

export default ResetPassword

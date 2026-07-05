import { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate, useLocation } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {

  const navigate = useNavigate()
  const location = useLocation()

  const {backendUrl, setIsLoggedin, getUserData} = useContext(AppContent)
  const [state, setState] = useState(location.state?.mode || 'Login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler = async (e)=>{
    try{
      e.preventDefault();


      if(state === 'Sign Up'){
        const {data} = await axios.post(backendUrl + '/api/auth/register', {name, email, password}, { withCredentials: true })

        if(data.success){
          setIsLoggedin(true)
          getUserData()
          navigate('/')
        }else{
        toast.error(data.message)
      }
      }else{
        const {data} = await axios.post(backendUrl + '/api/auth/login', {email, password}, { withCredentials: true })

        if(data.success){
          setIsLoggedin(true)
          getUserData()
          navigate('/')
        }else{
        toast.error(data.message)
      }
     } 
    } catch (error){
      toast.error(error.response?.data?.message || error.message)
    }
  }
  
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-purple-50 to-pink-50 px-6">

      <img src={assets.authnexusLogo} alt="AuthNexus"
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 sm:left-16 w-28 sm:w-32 cursor-pointer hover:scale-105 transition-all duration-300"
      />

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-purple-100 px-8 py-10">

        <div className="flex justify-center mb-6">
          <img src={assets.loginLogo}
            alt="Login"
            className="w-24 h-24"
          />
        </div>

        <h2 className="text-3xl font-bold text-center text-gray-900">
          {state === 'Sign Up'
            ? 'Create Your Account'
            : 'Welcome Back'}
        </h2>

        <p className="mt-3 mb-8 text-center text-gray-500">
          {state === 'Sign Up'
            ? 'Join AuthNexus and secure your digital identity.'
            : 'Sign in to continue securely.'}
        </p>

<form onSubmit={onSubmitHandler}>

  {state === 'Sign Up' && (
    <div className="mb-4 flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
      <img src={assets.manLogo} alt="" className="w-5 h-5 mr-3"/>
      <input
        onChange={e => setName(e.target.value)} 
        value={name}
        className="w-full bg-transparent outline-none"
        type="text"
        placeholder="Full Name"
        required
      />
    </div>
  )}

  <div className="mb-4 flex h-12 items-center rounded-xl border border-gray-200 bg-gray-50 px-4">
    <img src={assets.emailLogo} alt="" className="w-5 h-5 mr-3"/>
    <input 
       onChange={e => setEmail(e.target.value)} 
        value={email}
      className="w-full bg-transparent outline-none"
      type="email"
      placeholder="Email Address"
      required
    />
  </div>

  <div className="mb-2 flex h-12 items-center rounded-xl border border-gray-200 bg-gray-50 px-4">
    <img src={assets.lockLogo} alt="" className="w-5 h-5 mr-3"/>
    <input
      onChange={e => setPassword(e.target.value)} 
      value={password}
      className="w-full bg-transparent outline-none"
      type="password"
      placeholder="Password"
      required
    />
    
  </div>

{state === 'Login' && (
<p  onClick={()=>navigate('/reset-password')}className="mb-6 text-right text-sm font-medium text-purple-600 cursor-pointer hover:text-pink-500 transition-all duration-300">
  Forgot Password?
</p>
)}
<button className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 py-3 text-white font-semibold shadow-lg hover:scale-[1.02] transition-all duration-300">
  {state === 'Login' ? 'Login' : 'Create Account'}</button>

{state === 'Login' && (
<p className="mt-6 text-center text-sm text-gray-600">
  Don't have an account?
  <span
    onClick={() => setState('Sign Up')}
    className="ml-2 cursor-pointer font-semibold text-purple-600 hover:text-pink-500 transition-all duration-300">
    
    Sign Up
  </span>
</p>
)}

{state === 'Sign Up' && (
<p className="mt-6 text-center text-sm text-gray-600">
  Already have an account?
  <span
    onClick={() => setState('Login')}
    className="ml-2 cursor-pointer font-semibold text-purple-600 hover:text-pink-500 transition-all duration-300">
   
    Login
  </span>
</p>
)}

</form>

      </div>

    </div>
  )
}

export default Login
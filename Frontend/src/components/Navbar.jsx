import { assets } from '../assets/assets'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const Navbar = () => {

  const navigate = useNavigate()
  const {userData, backendUrl, setUserData, setIsLoggedin} = useContext(AppContent)

  const sendVerificationOtp = async ()=>{
    try {
      axios.defaults.withCredentials = true;
      const {data} = await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if(data.success){
        navigate('/email-verify')
        toast.success(data.message)
      }else{
        toast.error(data.message)
      }
    } catch(error){
      toast.error(error.message)
  }
}

  const logout = async ()=>{
    try {
      axios.default.withCredentials = true
      const { data } = await axios.post(backendUrl + '/api/auth/logout')
      data.success && setIsLoggedin(false)
      data.success && setUserData(false)
      navigate('/')

    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
  <div className="w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0">

    <img
      src={assets.authnexusLogo}
      alt="Logo"
      className="w-28 sm:w-32"
    />

    {userData ? (
      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 p-[2px] cursor-pointer shadow-sm hover:from-pink-500 hover:to-pink-500 transition-all duration-300 relative group">

  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
    <span className="font-semibold bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
      {userData.name[0].toUpperCase()}
    </span>
  </div>

  <div className="absolute hidden group-hover:block top-0 right-0 z-20 pt-12">
    <ul className="w-44 bg-white border border-purple-100 rounded-xl shadow-lg overflow-hidden text-sm text-gray-700">
      {!userData.isAccountVerified && (
        <li
          onClick={sendVerificationOtp}
          className="px-4 py-3 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple-600 cursor-pointer transition-all duration-200"
        >
          Verify Email
        </li>
      )}

      <li
        onClick={logout}
        className="px-4 py-3 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-pink-600 cursor-pointer transition-all duration-200"
      >
        Logout
      </li>
    </ul>
  </div>

</div>
    ) : (
      <button
        onClick={() => navigate('/login', { state: { mode: 'Login' } })}
        className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100"
      >
        Login
      </button>
    )}

  </div>
)
}

export default Navbar
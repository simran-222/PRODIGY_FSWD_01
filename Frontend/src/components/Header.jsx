import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContent } from '../context/AppContext'
const Header = () => {
  const navigate = useNavigate()
  const {userData} = useContext(AppContent)
  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-white via-purple-50 to-pink-50">

    

      <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-wide">
        Hello {userData ? userData.name : 'There'}!
        <span className="text-2xl"></span>
      </h1>

      <h2 className="mt-4 text-4xl sm:text-6xl font-bold text-gray-900 leading-tight">
        Welcome to
        <span className="block bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
          AuthNexus
        </span>
      </h2>

      <p className="mt-6 max-w-2xl text-gray-600 text-base sm:text-lg leading-8">
       Secure authentication made simple with JWT, email verification, password recovery, and protected routes—all built using the MERN Stack.
      </p>

      <button onClick={() => navigate('/login', { state: { mode: 'Sign Up' } })}
  className="mt-10 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 px-10 py-3 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-300">
  Get Started
</button>

    </div>
  )
}

export default Header
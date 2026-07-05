import Navbar from '../components/Navbar'
import Header from '../components/Header'

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-purple-50 to-pink-50">
      <Navbar />

      <main className="flex items-center justify-center min-h-screen px-6">
        <Header />
      </main>
    </div>
  )
}

export default Home
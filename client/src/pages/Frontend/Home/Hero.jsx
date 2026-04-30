import { useAuthContext } from "@/context/AuthContext"

const Hero = () => {
  const { user } = useAuthContext()
  return (
    <div className='flex flex-col md:flex-row items-center justify-between gap-6 px-4 py-12'>
      <div className='flex-1'>
        <h1 className='text-4xl font-bold mb-4 text-center'>Welcome to Our App</h1>
        {user && (
          <p className='text-lg text-center'>Hello, <span className="bg-indigo-500 text-white px-2 py-1 rounded-full">{user.fullName || 'Developer'} !</span></p>
        )}
      </div>
    </div>
  )
}

export default Hero
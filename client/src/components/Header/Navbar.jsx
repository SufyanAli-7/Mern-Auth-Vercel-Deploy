import { useAuthContext } from "@/context/AuthContext"
import { Space } from "antd"
import React from "react"
import { Link, useNavigate } from "react-router-dom"

const Navbar = () => {
    const { isAuth, handleLogout, user, sendVerificationOtp } = useAuthContext()
    const [open, setOpen] = React.useState(false)
    const [isDropdownOpen, setIsDropdownOpen] = React.useState(false)
    const navigate = useNavigate()

    return (
        <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

            <Link to="/">
                <h1 className="text-2xl font-bold text-indigo-500">Auth App</h1>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-8">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>

                <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
                    <input className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" type="text" placeholder="Search products" />
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.836 10.615 15 14.695" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path clipRule="evenodd" d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>

                {/* <div className="relative cursor-pointer">
                    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#615fff" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">3</button>
                </div> */}

                <Space size="small">
                    {!isAuth ?
                        <>
                            <button onClick={() => navigate("/auth/login")} className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full">
                                Login
                            </button>
                            <button onClick={() => navigate("/auth/register")} className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full">
                                Register
                            </button>
                        </>
                        :
                        <>
                            <button onClick={() => navigate("/dashboard")} className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full">
                                Dashboard
                            </button>
                            <div className="flex flex-wrap justify-center gap-12">
                                <div className="relative">
                                    <div className="h-10 w-10 rounded-full bg-indigo-500 relative cursor-pointer group">
                                        <p className="flex items-center justify-center h-full text-white text-xl font-semibold">
                                            {user.fullName.charAt(0)}
                                        </p>
                                        <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12'>
                                            <ul className='list-none m-0 p-2 bg-gray-100 text-sm rounded shadow-md border border-gray-200 relative z-10'>
                                                <li className='py-1 px-2 hover:bg-gray-200 cursor-text whitespace-nowrap'><span className="font-semibold text-lg">{user.fullName || 'Developer'}</span> <br /> <span className="text-sm text-gray-500">{user.email || ''}</span></li>
                                                {!user.isAccountVerified && <li className='py-1 px-2 hover:bg-gray-200 cursor-pointer font-semibold whitespace-nowrap' onClick={sendVerificationOtp}>Verify Email</li>}
                                                <li className='py-1 px-2 hover:bg-gray-200 cursor-pointer font-semibold' onClick={()=>{navigate("/auth/forgot-password")}}>Change Password</li>
                                                <li className='py-1 px-2 hover:bg-gray-200 cursor-pointer font-semibold' onClick={handleLogout}>Logout</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="absolute bottom top-7 left-7 h-3.5 w-3.5 rounded-full bg-green-500"></div>
                                </div>
                            </div>
                        </>
                    }
                </Space>
            </div>

            <button onClick={() => open ? setOpen(false) : setOpen(true)} aria-label="Menu" className="sm:hidden">
                {/* Menu Icon SVG */}
                <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="21" height="1.5" rx=".75" fill="#426287" />
                    <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
                    <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
                </svg>
            </button>

            {/* Mobile Menu */}
            <div className={`${open ? 'flex' : 'hidden'} absolute top-15 left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-10`}>
                <Link to="/" className="block">Home</Link>
                <Link to="/about" className="block">About</Link>
                <Link to="/contact" className="block">Contact</Link>
                <Space size="small">
                    {!isAuth ?
                        <>
                            <button onClick={() => navigate("/auth/login")} className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full">
                                Login
                            </button>
                            <button onClick={() => navigate("/auth/register")} className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full">
                                Register
                            </button>
                        </>
                        :
                        <>
                            <button onClick={() => navigate("/dashboard")} className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full">
                                Dashboard
                            </button>
                            <div className="flex flex-wrap justify-center gap-12">
                                <div className="relative">
                                    <div className="h-10 w-10 rounded-full bg-indigo-500 relative cursor-pointer"
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    >
                                        <p className="flex items-center justify-center h-full text-white text-xl font-semibold">
                                            {user.fullName.charAt(0)}
                                        </p>
                                        {isDropdownOpen && (
                                            <>
                                                {/* Full-screen invisible overlay that catches outside clicks */}
                                                <div
                                                    className="fixed inset-0 z-0 sm:hidden"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setIsDropdownOpen(false);
                                                    }}
                                                ></div>
                                                <div className='absolute top-0 right-0 z-10 text-black rounded pt-12 '>
                                                    <ul className='list-none m-0 p-2 bg-gray-100 shadow-md text-sm rounded border border-gray-200 relative z-10'>
                                                        <li className='py-1 px-2 hover:bg-gray-200 cursor-text whitespace-nowrap'><span className="font-semibold text-lg">{user.fullName || 'Developer'}</span> <br /> <span className="text-sm text-gray-500">{user.email || ''}</span></li>
                                                        {!user.isAccountVerified && <li className='py-1 px-2 hover:bg-gray-200 cursor-pointer font-semibold whitespace-nowrap' onClick={sendVerificationOtp}>Verify Email</li>}
                                                        <li className='py-1 px-2 hover:bg-gray-200 cursor-pointer font-semibold' onClick={()=>{navigate("/auth/forgot-password")}}>Change Password</li>
                                                        <li className='py-1 px-2 hover:bg-gray-200 cursor-pointer font-semibold' onClick={handleLogout}>Logout</li>
                                                    </ul>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    <div className="absolute bottom top-7 left-7 h-3.5 w-3.5 rounded-full bg-green-500"></div>
                                </div>
                            </div>
                        </>
                    }
                </Space>
            </div>

        </nav>
    )
}

export default Navbar
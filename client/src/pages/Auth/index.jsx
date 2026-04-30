import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './Login'
import Register from './Register'
import Page404 from '@/components/Misc/Page404'
import EmailVerify from './EmailVerify'
import ForgotPassword from './ForgotPassword'

const Auth = () => {
  return (
    <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/email-verify' element={<EmailVerify />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='*' element={<Page404 />} />
    </Routes>
  )
}

export default Auth
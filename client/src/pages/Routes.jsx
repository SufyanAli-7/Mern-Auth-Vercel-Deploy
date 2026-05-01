import { Navigate, Route, Routes } from 'react-router-dom'
import Frontend from './Frontend'
import Dashboard from './Dashboard'
import Auth from './Auth'
import EmailVerify from './Auth/EmailVerify'
import Page404 from '@/components/Misc/Page404'
import { useAuthContext } from '@/context/AuthContext'
import ProtectedRoute from '@/components/Misc/ProtectedRoute'
import ForgotPassword from './Auth/ForgotPassword'

const Index = () => {
  const { isAuth } = useAuthContext()
  return (
    <Routes>
         <Route path='/*' element={<Frontend />} />
         <Route path='/auth/email-verify' element={isAuth ? <EmailVerify /> : <Navigate to='/auth/login' />} />
         <Route path='/auth/forgot-password' element={<ForgotPassword />} />
         <Route path='/auth/*' element={!isAuth ? <Auth /> : <Navigate to='/' />} />
         <Route path='/dashboard/*' element={<ProtectedRoute Component={Dashboard} />} />
         <Route path='*' element={<Page404 />} />
    </Routes>
  )
}

export default Index
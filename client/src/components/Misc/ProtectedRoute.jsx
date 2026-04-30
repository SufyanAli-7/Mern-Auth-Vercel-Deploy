import { useAuthContext } from "@/context/AuthContext"
import { Navigate } from "react-router-dom"

const ProtectedRoute = ({ Component }) => {
    const { isAuth } = useAuthContext()
  return (
    isAuth ? <Component /> : <Navigate to="/auth/login" />
  )
}

export default ProtectedRoute
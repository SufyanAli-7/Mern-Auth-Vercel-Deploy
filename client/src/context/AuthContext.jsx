import axios from "axios";
import { createContext, useContext,useState ,useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

const initialState = {
    isAuth: false,
    user: {}
}

const AuthContextProvider = ({ children }) => {
    const navigate = useNavigate();
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [state, setState] = useState(initialState)

    const [isAppLoading, setIsAppLoading] = useState(true)

    const readProfile = () => {
        axios.defaults.withCredentials = true;
        axios.get(`${backendUrl}/api/user/data`)
        .then((res) => {
            const { success, userData } = res.data;
            if (success) {
                setState({
                    isAuth: true,
                    user: userData
                });
            }
        })
        .catch((err) => {
            const { status } = err.response || {};            
            if (status !== 401) {
                console.error("Error fetching profile:", err);
            }
        })
        .finally(() => {
            setIsAppLoading(false);
        });
    }

    useEffect(() => {
        readProfile()
    }, [])

    const sendVerificationOtp = () => {
        axios.post(`${backendUrl}/api/auth/send-verify-otp`)
            .then(res => {
                const { success, message } = res.data;
                if (success) {                    
                    window.toastify(message, "success");
                    navigate('/auth/email-verify')
                }
            })
            .catch(err => {
                window.toastify(err.response?.data?.message || 'Failed to send OTP', "error");
            })
    }

    const handleLogout = () => {
        axios.post(`${backendUrl}/api/auth/logout`)
        .then((res) => {
            const { success ,message } = res.data;
            if (success) {
                setState(initialState);
                navigate('/auth/login')
               return window.toastify(message, "success")
            }
        })
        .catch((err) => {
            console.error(err.response?.data?.message || "Failed to logout");
        });
    };

    const value = {
        backendUrl,
        ...state,
        isAppLoading,
        dispatch: setState,
        readProfile,
        handleLogout,
        sendVerificationOtp
    };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContextProvider

export const useAuthContext = () => useContext(AuthContext)
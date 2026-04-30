import ScreenLoader from './components/Misc/ScreenLoader'
import './config/global'
import { useAuthContext } from './context/AuthContext'
import Routes from './pages/Routes'
import { ConfigProvider } from 'antd'

const App = () => {
  const { isAppLoading } = useAuthContext()
  return (
    <ConfigProvider theme={ { components: { Button: { controlOutline: 0 } } } }>
        {!isAppLoading ? <Routes /> : <ScreenLoader />}
    </ConfigProvider>
  )
}

export default App
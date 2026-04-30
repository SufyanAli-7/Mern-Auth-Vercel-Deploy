import { useAuthContext } from '@/context/AuthContext'
import { Form, Input, Typography,Row,Col, Button } from 'antd'
import axios from 'axios'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const { Title,Paragraph } = Typography
const { Item } = Form

const initialState = {email: '',password: ''}
const Login = () => {
  const { readProfile } = useAuthContext()
  const navigate = useNavigate()
  const { backendUrl } = useAuthContext()
  const [state, setState] = useState(initialState)
  const [isloading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setState(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleSubmit = () => {
    let { email, password } = state
    if(!email || !password) {
      return window.toastify('Please fill in all fields', 'error')
    }
    setIsLoading(true)
    const userData = {
      email,
      password
    }
    axios.post(`${backendUrl}/api/auth/login`, userData)
      .then(res => {
        const { success, message } = res.data
        if (success) {
          readProfile()
          navigate('/')
          return window.toastify( message, 'success')
        }
      })
      .catch(err => {
        window.toastify(err.response?.data?.message || 'An error occurred', 'error')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  return (
    <div className='flex justify-center items-center bg-indigo-500 min-h-screen px-4'>
      <div className='p-4 md:px-6 rounded-lg bg-white w-full max-w-md py-5 shadow-lg'>
        <Title className='text-center' level={1}>Login</Title>
        <Paragraph className='text-center'>Don't have an account? <Link to='/auth/register' >Register here</Link></Paragraph>
        <Form layout='vertical'>
          <Row>
            <Col span={24}> 
              <Item label='Email' required>
                <Input placeholder='Enter your email' size='large' name='email' onChange={handleChange} />
              </Item>
            </Col>
            <Col span={24}> 
              <Item label='Password' required>
                <Input.Password placeholder='Enter your password' size='large' name='password' onChange={handleChange}/>
              </Item>
              <Paragraph>Forget password? <Link to='/auth/forgot-password' >Reset Password</Link></Paragraph>
            </Col>
            <Col span={24}> 
              <Button onClick={handleSubmit} loading={isloading} type='primary' size='large' htmlType='submit' block>Login</Button>
            </Col>
          </Row> 
        </Form>
      </div>      
    </div>
  )
}

export default Login 
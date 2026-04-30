import { useAuthContext } from '@/context/AuthContext'
import { Form, Input, Typography,Row,Col, Button } from 'antd'
import axios from 'axios'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const { Title,Paragraph } = Typography
const { Item } = Form

const initialState = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: ''
}
const Register = () => {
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
    let { fullName, email, password, confirmPassword } = state
    fullName = fullName.trim()
    if (fullName.length < 3) {
      return window.toastify('Full name must be at least 3 characters long', 'error')
    }
    if (!window.isValidEmail(email)) {
      return window.toastify('Please enter a valid email address', 'error')
    }
    if (password.length < 8) {
      return window.toastify('Password must be at least 8 characters long', 'error')
    }
    if (password !== confirmPassword) {
      return window.toastify('Passwords do not match', 'error')
    }    
    setIsLoading(true)
    const userData = {
      fullName,
      email,
      password
    }
    axios.post(`${backendUrl}/api/auth/register`, userData)
      .then(res => {
        const { success, message } = res.data
        if (success) {
          navigate('/auth/login')
          return window.toastify( message, 'success')
        }
      })
      .catch(err => {
        window.toastify(err.response?.data?.message || 'Registration failed. Please try again.', 'error')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }


  return (
    <div className='flex justify-center items-center bg-indigo-500 min-h-screen px-4'>
      <div className='p-4 md:px-6 rounded-lg bg-white w-full max-w-md py-5 shadow-lg'>
        <Title className='text-center' level={1}>Register</Title>
        <Paragraph className='text-center'>Already have an account? <Link to='/auth/login' >Login here</Link></Paragraph>
        <Form layout='vertical'>
          <Row>
            <Col span={24}> 
              <Item label='Full Name' required>
                <Input placeholder='Enter your full name' size='large' name='fullName' onChange={handleChange} />
              </Item>
            </Col>
            <Col span={24}> 
              <Item label='Email' required>
                <Input placeholder='Enter your email' size='large' name='email' onChange={handleChange} />
              </Item>
            </Col>
            <Col span={24}> 
              <Item label='Password' required>
                <Input.Password placeholder='Enter your password' size='large' name='password' onChange={handleChange}/>
              </Item>
            </Col>
            <Col span={24}> 
              <Item label='Confirm Password' required>
                <Input.Password placeholder='Confirm your password' size='large' name='confirmPassword' onChange={handleChange}/>
              </Item>
            </Col>
            <Col span={24}> 
              <Button onClick={handleSubmit} loading={isloading} type='primary' size='large' htmlType='submit' block>Register</Button>
            </Col>
          </Row> 
        </Form>
      </div>      
    </div>
  )
}

export default Register 
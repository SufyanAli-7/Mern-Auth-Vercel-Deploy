import { useAuthContext } from '@/context/AuthContext';
import { Form, Typography,Row,Col, Input, Button} from 'antd'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react'


const { Title,Paragraph } = Typography

const EmailVerify = () => {
    const { backendUrl, readProfile } = useAuthContext();
    const [otp, setOtp] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleOtpChange = (text) => {
        setOtp(text);
    };

    const handleVerifyOtp = () => {
        setIsLoading(true);
        axios.defaults.withCredentials = true;
        axios.post(`${backendUrl}/api/auth/verify-account`, { otp })
            .then(res => {
                const { success, message } = res.data;
                if (success) {
                    window.toastify(message, "success");
                    readProfile();
                    navigate('/');                     
                }
            })
            .catch(err => {
                window.toastify(err.response?.data?.message || 'Failed to verify OTP', "error");
            })
            .finally(() => {
                setIsLoading(false);
            });
            
    }

    return (
        <div className='flex justify-center items-center bg-indigo-500 min-h-screen px-4'>
            <div className='p-4 md:p-8 rounded-lg bg-white w-full max-w-md py-5 shadow-lg'>
                <Title className='text-center' level={1}>Email Verify OTP</Title>
                <Paragraph className='text-center'>Enter the 6-digit code sent to your email id.</Paragraph>
                <Form layout='vertical'>
                    <Row>
                        <Col span={24} className='mt-4'>
                            <Input.OTP size='large' onChange={handleOtpChange} />
                        </Col>
                        <Col span={24}>
                            <Button type='primary' loading={isLoading} htmlType='submit' className='mt-6' block size='large' onClick={handleVerifyOtp}>
                                Verify OTP
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </div>
        </div>
    )
}

export default EmailVerify
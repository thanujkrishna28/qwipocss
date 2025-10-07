import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Mail, Lock, ArrowLeft, User, Shield, CheckCircle, Clock, Users, TrendingUp } from 'lucide-react';
import styled, { keyframes } from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
`;

// Styled Components
const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

  @media (max-width: 768px) {
    padding: 0.5rem;
  }
`;

const LoginCard = styled.div`
  background: white;
  border-radius: 24px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  width: 100%;
  max-width: 1200px;
  min-height: 700px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
`;

const FormSection = styled.div`
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  animation: ${slideIn} 0.6s ease-out;

  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const ImageSection = styled.div`
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 968px) {
    display: none;
  }
`;

const BackgroundImage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80');
  background-size: cover;
  background-position: center;
  opacity: 0.1;
`;

const WelcomeContent = styled.div`
  position: relative;
  z-index: 2;
  color: white;
  text-align: center;
  padding: 2rem;
  max-width: 400px;
`;

const WelcomeTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #fff, #e2e8f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const WelcomeSubtitle = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const RealTimeStats = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const StatItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  &:last-child {
    border-bottom: none;
  }
`;

const StatInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const StatValue = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  opacity: 0.8;
`;

const StatTrend = styled.div`
  font-size: 0.8rem;
  color: ${props => props.positive ? '#10b981' : '#ef4444'};
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #6b7280;
  text-decoration: none;
  font-weight: 600;
  margin-bottom: 2rem;
  padding: 0.5rem 0;
  transition: color 0.2s ease;

  &:hover {
    color: #374151;
  }
`;

const FormHeader = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;
`;

const FormTitle = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
`;

const FormSubtitle = styled.p`
  color: #6b7280;
  font-size: 1rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: #374151;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const InputContainer = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1rem;
  padding-right: ${props => props.hasIcon ? '3rem' : '1rem'};
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1rem;
  background: white;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  &.error {
    border-color: #ef4444;
  }
`;

const InputIcon = styled.div`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  cursor: pointer;

  &:hover {
    color: #374151;
  }
`;

const ErrorText = styled.span`
  color: #ef4444;
  font-size: 0.8rem;
  font-weight: 500;
`;

const LoginButton = styled.button`
  width: 100%;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 2rem 0;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #e5e7eb;
  }
  
  span {
    padding: 0 1rem;
    color: #6b7280;
    font-size: 0.9rem;
  }
`;

const SocialLogin = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const SocialButton = styled.button`
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  background: white;
  color: #374151;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    border-color: #667eea;
    transform: translateY(-1px);
  }
`;

const FooterText = styled.div`
  text-align: center;
  color: #6b7280;
  font-size: 0.9rem;
`;

const LinkText = styled(Link)`
  color: #667eea;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

const LoadingSpinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const SecurityBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  margin-top: 1rem;
  color: #64748b;
  font-size: 0.9rem;
`;

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Real-time metrics state
  const [metrics, setMetrics] = useState({
    activeUsers: 1247,
    transactions: 892,
    responseTime: 28
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 3),
        transactions: prev.transactions + Math.floor(Math.random() * 5),
        responseTime: Math.max(20, Math.min(40, prev.responseTime + Math.floor(Math.random() * 4 - 2)))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: 'onChange' });

  const from = location.state?.from?.pathname || '/';

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const result = await login(data.email, data.password);
      if (result.success) {
        toast.success('Welcome back! Login successful.');
        navigate(from, { replace: true });
      } else {
        toast.error(result.message || 'Invalid email or password');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <LoginContainer>
      <LoginCard>
        <FormSection>
          <BackLink to="/">
            <ArrowLeft size={18} />
            Back to Home
          </BackLink>

          <FormHeader>
            <FormTitle>Welcome Back</FormTitle>
            <FormSubtitle>Sign in to continue to your dashboard</FormSubtitle>
          </FormHeader>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <FormGroup>
              <Label htmlFor="email">
                <Mail size={16} />
                Email Address
              </Label>
              <InputContainer>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  className={errors.email ? 'error' : ''}
                  hasIcon={true}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Please enter a valid email address',
                    },
                  })}
                />
                <InputIcon>
                  <Mail size={18} />
                </InputIcon>
              </InputContainer>
              {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
            </FormGroup>

            <FormGroup>
              <Label htmlFor="password">
                <Lock size={16} />
                Password
              </Label>
              <InputContainer>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className={errors.password ? 'error' : ''}
                  hasIcon={true}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                />
                <InputIcon onClick={togglePasswordVisibility}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </InputIcon>
              </InputContainer>
              {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
            </FormGroup>

            <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
              <LinkText to="/forgot-password">
                Forgot your password?
              </LinkText>
            </div>

            <LoginButton type="submit" disabled={isLoading || !isValid}>
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  Signing In...
                </>
              ) : (
                'Sign In to Dashboard'
              )}
            </LoginButton>

            <SecurityBadge>
              <Shield size={16} />
              Your information is securely encrypted
            </SecurityBadge>

            <Divider>
              <span>Or continue with</span>
            </Divider>

            <SocialLogin>
              <SocialButton type="button">
                <img src="https://www.google.com/favicon.ico" alt="Google" width="16" height="16" />
                Google
              </SocialButton>
              <SocialButton type="button">
                <img src="https://github.com/favicon.ico" alt="GitHub" width="16" height="16" />
                GitHub
              </SocialButton>
            </SocialLogin>

            <FooterText>
              Don't have an account?{' '}
              <LinkText to="/register">
                Create account
              </LinkText>
            </FooterText>
          </Form>
        </FormSection>

        <ImageSection>
          <BackgroundImage />
          <WelcomeContent>
            <WelcomeTitle>Welcome Back!</WelcomeTitle>
            <WelcomeSubtitle>
              We're glad to see you again. Access your personalized dashboard and continue from where you left off.
            </WelcomeSubtitle>
            
            <RealTimeStats>
              <StatItem>
                <StatInfo>
                  <Users size={20} />
                  <div>
                    <StatValue>{metrics.activeUsers}</StatValue>
                    <StatLabel>Active Users</StatLabel>
                  </div>
                </StatInfo>
                <StatTrend positive>
                  <TrendingUp size={14} />
                  +12.4%
                </StatTrend>
              </StatItem>

              <StatItem>
                <StatInfo>
                  <CheckCircle size={20} />
                  <div>
                    <StatValue>{metrics.transactions}</StatValue>
                    <StatLabel>Transactions Today</StatLabel>
                  </div>
                </StatInfo>
                <StatTrend positive>
                  <TrendingUp size={14} />
                  +8.2%
                </StatTrend>
              </StatItem>

              <StatItem>
                <StatInfo>
                  <Clock size={20} />
                  <div>
                    <StatValue>{metrics.responseTime}ms</StatValue>
                    <StatLabel>Avg. Response Time</StatLabel>
                  </div>
                </StatInfo>
                <StatTrend positive>
                  <TrendingUp size={14} />
                  Fast
                </StatTrend>
              </StatItem>
            </RealTimeStats>
          </WelcomeContent>
        </ImageSection>
      </LoginCard>
    </LoginContainer>
  );
};

export default Login;
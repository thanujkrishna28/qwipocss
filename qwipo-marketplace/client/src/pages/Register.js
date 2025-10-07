import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Mail, Lock, User, Building, Phone, MapPin, ArrowLeft } from 'lucide-react';
import styled, { keyframes } from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

// Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
`;

const glow = keyframes`
  0%, 100% {
    box-shadow: 0 0 5px rgba(59, 130, 246, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.6);
  }
`;

// Styled Components
const RegisterContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.2) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const RegisterCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 0;
  width: 100%;
  max-width: 1000px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 700px;
  animation: ${fadeInUp} 0.8s ease-out;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
`;

const FormPane = styled.div`
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  animation: ${slideInRight} 0.8s ease-out;

  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const ImagePane = styled.div`
  position: relative;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;

  @media (max-width: 900px) {
    display: none;
  }
`;

const SideImage = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  position: relative;
  z-index: 2;
`;

const Illustration = styled.div`
  font-size: 5rem;
  margin-bottom: 2rem;
  animation: ${pulse} 3s infinite;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.2));
`;

const ImageTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #fff, #e2e8f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ImageSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
  line-height: 1.6;
  max-width: 280px;
`;

const RegisterHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const RegisterTitle = styled.h1`
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
`;

const RegisterSubtitle = styled.p`
  color: #64748b;
  font-size: 0.95rem;
  font-weight: 500;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: #374151;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const InputContainer = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.875rem 1rem;
  padding-right: ${props => props.hasIcon ? '2.5rem' : '1rem'};
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.9rem;
  background: #ffffff;
  transition: all 0.3s ease;
  font-weight: 500;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
    transform: translateY(-1px);
  }

  &.error {
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.875rem 1rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.9rem;
  background: #ffffff;
  transition: all 0.3s ease;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
    transform: translateY(-1px);
  }

  &.error {
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
  }
`;

const InputIcon = styled.div`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: #667eea;
  }
`;

const ErrorText = styled.span`
  color: #ef4444;
  font-size: 0.75rem;
  font-weight: 600;
`;

const RegisterButton = styled.button`
  width: 100%;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.5s;
  }

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 25px rgba(102, 126, 234, 0.4);
    
    &::before {
      left: 100%;
    }
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const LocationButton = styled.button`
  width: 100%;
  padding: 0.875rem 2rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
  box-shadow: 0 6px 15px rgba(16, 185, 129, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(16, 185, 129, 0.4);
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 1.5rem 0;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
  }
  
  span {
    padding: 0 1rem;
    color: #64748b;
    font-size: 0.85rem;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.9);
  }
`;

const SocialRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
`;

const SocialBtn = styled.button`
  padding: 0.75rem;
  border-radius: 10px;
  border: 1.5px solid #e2e8f0;
  color: #374151;
  background: #ffffff;
  font-weight: 600;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
    border-color: #667eea;
  }

  &.google { 
    border-color: #ef4444; 
    color: #dc2626; 
    background: #fff5f5; 
    
    &:hover {
      background: #fef2f2;
      box-shadow: 0 6px 15px rgba(239, 68, 68, 0.2);
    }
  }
  
  &.facebook { 
    border-color: #3b82f6; 
    color: #2563eb; 
    background: #eff6ff; 
    
    &:hover {
      background: #dbeafe;
      box-shadow: 0 6px 15px rgba(59, 130, 246, 0.2);
    }
  }
  
  &.twitter { 
    border-color: #06b6d4; 
    color: #0891b2; 
    background: #ecfeff; 
    
    &:hover {
      background: #cffafe;
      box-shadow: 0 6px 15px rgba(6, 182, 212, 0.2);
    }
  }
`;

const LinkText = styled(Link)`
  color: #667eea;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    color: #5a67d8;
    text-decoration: underline;
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  padding: 0.5rem 0;
  transition: all 0.3s ease;
  width: fit-content;

  &:hover {
    color: #374151;
    transform: translateX(-3px);
  }
`;

const UserTypeSelector = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

const UserTypeButton = styled.button`
  padding: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  color: #374151;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);

  &.active {
    border-color: #667eea;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  }

  &:hover:not(.active) {
    border-color: #cbd5e1;
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }
`;

const LoadingSpinner = styled.div`
  width: 18px;
  height: 18px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    setValue,
  } = useForm({ 
    mode: 'onChange',
    defaultValues: {
      userType: 'retailer',
      businessType: 'general',
      'address.country': 'India'
    }
  });

  const userType = watch('userType', 'retailer');

  const [locating, setLocating] = useState(false);

  const useMyLocation = async () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        // Save coordinates as [lng, lat] into GeoJSON location
        setValue('address.location.coordinates', [longitude, latitude]);
        // Reverse geocode using OpenStreetMap Nominatim (no API key needed)
        const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
        const data = await resp.json();
        const addr = data.address || {};
        // Best-effort mapping
        if (addr.city || addr.town || addr.village) setValue('address.city', addr.city || addr.town || addr.village);
        if (addr.state) setValue('address.state', addr.state);
        if (addr.postcode) setValue('address.zipCode', addr.postcode);
        toast.success('Location detected');
      } catch (e) {
        console.error(e);
        toast.error('Failed to fetch address from location');
      } finally {
        setLocating(false);
      }
    }, (err) => {
      console.error(err);
      toast.error('Unable to get your location');
      setLocating(false);
    }, { enableHighAccuracy: true, timeout: 10000 });
  };

  const onSubmit = async (data) => {
    console.log('Form data being submitted:', data);
    setIsLoading(true);
    try {
      const result = await registerUser(data);
      if (result.success) {
        toast.success('Registration successful! Please check your email for verification.');
        navigate('/');
      } else {
        toast.error(result.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error in form:', error);
      toast.error('An error occurred during registration');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <RegisterContainer>
      <RegisterCard>
        <FormPane>
          <BackLink to="/">
            <ArrowLeft size={18} />
            Back to Home
          </BackLink>

          <RegisterHeader>
            <RegisterTitle>Join Qwipo Marketplace</RegisterTitle>
            <RegisterSubtitle>Create your account to get started</RegisterSubtitle>
          </RegisterHeader>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <FormGroup>
              <Label>Account Type</Label>
              <UserTypeSelector>
                <UserTypeButton
                  type="button"
                  className={userType === 'retailer' ? 'active' : ''}
                  onClick={() => {
                    setValue('userType', 'retailer', { shouldValidate: true, shouldDirty: true });
                  }}
                >
                  Retailer
                </UserTypeButton>
                <UserTypeButton
                  type="button"
                  className={userType === 'distributor' ? 'active' : ''}
                  onClick={() => {
                    setValue('userType', 'distributor', { shouldValidate: true, shouldDirty: true });
                  }}
                >
                  Distributor
                </UserTypeButton>
              </UserTypeSelector>
              <input
                type="hidden"
                {...register('userType', { required: true })}
              />
            </FormGroup>

            <FormRow>
              <FormGroup>
                <Label htmlFor="firstName">First Name</Label>
                <InputContainer>
                  <Input
                    id="firstName"
                    type="text"
                    placeholder="Enter first name"
                    className={errors.firstName ? 'error' : ''}
                    {...register('firstName', {
                      required: 'First name is required',
                      minLength: {
                        value: 2,
                        message: 'First name must be at least 2 characters',
                      },
                    })}
                  />
                  <InputIcon>
                    <User size={16} />
                  </InputIcon>
                </InputContainer>
                {errors.firstName && <ErrorText>{errors.firstName.message}</ErrorText>}
              </FormGroup>

              <FormGroup>
                <Label htmlFor="lastName">Last Name</Label>
                <InputContainer>
                  <Input
                    id="lastName"
                    type="text"
                    placeholder="Enter last name"
                    className={errors.lastName ? 'error' : ''}
                    {...register('lastName', {
                      required: 'Last name is required',
                      minLength: {
                        value: 2,
                        message: 'Last name must be at least 2 characters',
                      },
                    })}
                  />
                  <InputIcon>
                    <User size={16} />
                  </InputIcon>
                </InputContainer>
                {errors.lastName && <ErrorText>{errors.lastName.message}</ErrorText>}
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label htmlFor="email">Email Address</Label>
              <InputContainer>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className={errors.email ? 'error' : ''}
                  hasIcon={true}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Invalid email address',
                    },
                  })}
                />
                <InputIcon>
                  <Mail size={16} />
                </InputIcon>
              </InputContainer>
              {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
            </FormGroup>

            <FormGroup>
              <Label htmlFor="phone">Phone Number</Label>
              <InputContainer>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  className={errors.phone ? 'error' : ''}
                  hasIcon={true}
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^\+?[\d\s-()]+$/,
                      message: 'Invalid phone number',
                    },
                  })}
                />
                <InputIcon>
                  <Phone size={16} />
                </InputIcon>
              </InputContainer>
              {errors.phone && <ErrorText>{errors.phone.message}</ErrorText>}
            </FormGroup>

            <FormGroup>
              <Label htmlFor="businessName">Business Name</Label>
              <Input
                id="businessName"
                type="text"
                placeholder="Enter your business name"
                className={errors.businessName ? 'error' : ''}
                {...register('businessName', {
                  required: 'Business name is required',
                })}
              />
              {errors.businessName && <ErrorText>{errors.businessName.message}</ErrorText>}
            </FormGroup>

            <FormGroup>
              <Label htmlFor="businessType">Business Type</Label>
              <Select
                id="businessType"
                className={errors.businessType ? 'error' : ''}
                {...register('businessType', {
                  required: 'Business type is required',
                })}
              >
                <option value="">Select business type</option>
                <option value="grocery">Grocery</option>
                <option value="electronics">Electronics</option>
                <option value="clothing">Clothing</option>
                <option value="pharmacy">Pharmacy</option>
                <option value="general">General</option>
                <option value="other">Other</option>
              </Select>
              {errors.businessType && <ErrorText>{errors.businessType.message}</ErrorText>}
            </FormGroup>

            <FormGroup>
              <Label htmlFor="street">Street Address</Label>
              <Input
                id="street"
                type="text"
                placeholder="Enter street address"
                className={errors.address?.street ? 'error' : ''}
                {...register('address.street', {
                  required: 'Street address is required',
                })}
              />
              {errors.address?.street && <ErrorText>{errors.address.street.message}</ErrorText>}
            </FormGroup>

            <FormRow>
              <FormGroup>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  type="text"
                  placeholder="Enter city"
                  className={errors.address?.city ? 'error' : ''}
                  {...register('address.city', {
                    required: 'City is required',
                  })}
                />
                {errors.address?.city && <ErrorText>{errors.address.city.message}</ErrorText>}
              </FormGroup>

              <FormGroup>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  type="text"
                  placeholder="Enter state"
                  className={errors.address?.state ? 'error' : ''}
                  {...register('address.state', {
                    required: 'State is required',
                  })}
                />
                {errors.address?.state && <ErrorText>{errors.address.state.message}</ErrorText>}
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label htmlFor="zipCode">ZIP Code</Label>
                <Input
                  id="zipCode"
                  type="text"
                  placeholder="Enter ZIP code"
                  className={errors.address?.zipCode ? 'error' : ''}
                  {...register('address.zipCode', {
                    required: 'ZIP code is required',
                  })}
                />
                {errors.address?.zipCode && <ErrorText>{errors.address.zipCode.message}</ErrorText>}
              </FormGroup>

              <FormGroup>
                <Label htmlFor="country">Country</Label>
                <Select
                  id="country"
                  className={errors.address?.country ? 'error' : ''}
                  {...register('address.country', {
                    required: 'Country is required',
                  })}
                >
                  <option value="">Select country</option>
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="Other">Other</option>
                </Select>
                {errors.address?.country && <ErrorText>{errors.address.country.message}</ErrorText>}
              </FormGroup>
            </FormRow>

            {/* Hidden field for coordinates */}
            <input type="hidden" {...register('address.location.coordinates')} />

            <LocationButton type="button" onClick={useMyLocation} disabled={locating}>
              {locating ? <LoadingSpinner /> : 'Use my location'}
            </LocationButton>

            <FormGroup>
              <Label htmlFor="password">Password</Label>
              <InputContainer>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  className={errors.password ? 'error' : ''}
                  hasIcon={true}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 8,
                      message: 'Password must be at least 8 characters',
                    },
                  })}
                />
                <InputIcon onClick={togglePasswordVisibility}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </InputIcon>
              </InputContainer>
              {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
            </FormGroup>

            <RegisterButton type="submit" disabled={isLoading || !isValid}>
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </RegisterButton>

            <Divider>
              <span>or</span>
            </Divider>

            <SocialRow>
              <SocialBtn className="google" type="button">Google</SocialBtn>
              <SocialBtn className="facebook" type="button">Facebook</SocialBtn>
              <SocialBtn className="twitter" type="button">Twitter</SocialBtn>
            </SocialRow>

            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>
                Already have an account?{' '}
              </span>
              <LinkText to="/login">Sign in here</LinkText>
            </div>
          </Form>
        </FormPane>

        <ImagePane>
          <SideImage>
            <Illustration>
              <Building size={80} />
            </Illustration>
            <ImageTitle>Qwipo Marketplace</ImageTitle>
            <ImageSubtitle>
              Connect with trusted distributors and retailers. 
              Streamline your business operations with AI-powered insights.
            </ImageSubtitle>
          </SideImage>
        </ImagePane>
      </RegisterCard>
    </RegisterContainer>
  );
};

export default Register;
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { 
  User, Mail, Phone, Building, MapPin, Settings, Save, Edit3, Shield, 
  Award, CheckCircle, Clock, Star, Calendar, TrendingUp, Package, 
  CreditCard, Bell, Globe, ShieldCheck, BadgeCheck, Activity
} from 'lucide-react';
import styled, { keyframes, css } from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

// Enhanced Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
`;

const gradientShift = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: 200px 0;
  }
`;

// Real-time Activity Indicator
const ActivityIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2rem;
  margin-top: 1rem;
  animation: ${fadeInUp} 0.6s ease-out;
`;

const ActivityDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  animation: ${pulse} 2s ease-in-out infinite;
`;

const ProfileContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-size: 200% 200%;
  animation: ${gradientShift} 8s ease infinite;
  color: white;
  padding: 5rem 0 3rem;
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
      radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.4) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  line-height: 1.1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  animation: ${fadeInUp} 0.8s ease-out;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.375rem;
  margin-bottom: 0;
  opacity: 0.95;
  max-width: 500px;
  font-weight: 400;
  line-height: 1.5;
  animation: ${fadeInUp} 1s ease-out;

  @media (max-width: 768px) {
    font-size: 1.125rem;
  }
`;

const ContentSection = styled.section`
  padding: 3rem 0;
  margin-top: -2rem;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 2.5rem;
  align-items: start;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const Sidebar = styled.div`
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 1.5rem;
  padding: 2.5rem;
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(0, 0, 0, 0.05);
  height: fit-content;
  position: sticky;
  top: 2rem;
  animation: ${fadeInUp} 0.6s ease-out;
`;

const ProfileAvatar = styled.div`
  width: 10rem;
  height: 10rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  margin: 0 auto 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  font-weight: 700;
  border: 4px solid white;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
  }

  &:hover {
    transform: scale(1.05);
    
    &::before {
      transform: translateX(100%);
    }
  }
`;

const ProfileName = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
  color: #1e293b;
  margin-bottom: 0.5rem;
  line-height: 1.3;
`;

const ProfileRole = styled.div`
  text-align: center;
  color: #64748b;
  font-size: 0.875rem;
  margin-bottom: 2rem;
  text-transform: capitalize;
  font-weight: 600;
  padding: 0.5rem 1rem;
  background: #f1f5f9;
  border-radius: 2rem;
  display: inline-block;
`;

const VerificationStatus = styled.div`
  background: #f0fdf4;
  border: 1px solid #dcfce7;
  border-radius: 1rem;
  padding: 1.5rem;
  margin-bottom: 2rem;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const StatusIcon = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: ${props => props.verified ? '#dcfce7' : '#fef3c7'};
  color: ${props => props.verified ? '#16a34a' : '#d97706'};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  ${StatusItem}:hover & {
    transform: scale(1.1);
  }
`;

const StatusText = styled.div`
  flex: 1;
`;

const StatusLabel = styled.div`
  font-size: 0.875rem;
  color: #64748b;
  margin-bottom: 0.25rem;
`;

const StatusValue = styled.div`
  font-weight: 600;
  color: #1e293b;
  font-size: 0.875rem;
`;

const ProfileStats = styled.div`
  border-top: 1px solid #e2e8f0;
  padding-top: 2rem;
`;

const StatItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
  padding: 0.75rem;
  border-radius: 0.75rem;
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || '0s'};

  &:hover {
    background: #f8fafc;
    transform: translateX(5px);
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

const StatLabel = styled.span`
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StatValue = styled.span`
  color: #1e293b;
  font-weight: 700;
  font-size: 0.875rem;
`;

const MainContent = styled.div`
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 1.5rem;
  padding: 2.5rem;
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(0, 0, 0, 0.05);
  animation: ${fadeInUp} 0.8s ease-out;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const EditButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border: none;
  border-radius: 0.75rem;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);

    &::before {
      left: 100%;
    }
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const FormSection = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 2rem;
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || '0s'};

  &:hover {
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const SectionTitleSmall = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 1.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || '0s'};
`;

const Label = styled.label`
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const InputWrapper = styled.div`
  position: relative;
`;

const Input = styled.input`
  padding: 1rem 1.25rem;
  border: 1px solid ${props => props.error ? '#ef4444' : '#d1d5db'};
  border-radius: 0.75rem;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  background: ${props => props.disabled ? '#f8fafc' : 'white'};
  width: 100%;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
    transform: translateY(-1px);
  }

  &:disabled {
    background: #f8fafc;
    color: #6b7280;
    cursor: not-allowed;
  }
`;

const Select = styled.select`
  padding: 1rem 1.25rem;
  border: 1px solid ${props => props.error ? '#ef4444' : '#d1d5db'};
  border-radius: 0.75rem;
  font-size: 0.875rem;
  background: ${props => props.disabled ? '#f8fafc' : 'white'};
  transition: all 0.3s ease;
  width: 100%;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
    transform: translateY(-1px);
  }

  &:disabled {
    background: #f8fafc;
    color: #6b7280;
    cursor: not-allowed;
  }
`;

const TextArea = styled.textarea`
  padding: 1rem 1.25rem;
  border: 1px solid ${props => props.error ? '#ef4444' : '#d1d5db'};
  border-radius: 0.75rem;
  font-size: 0.875rem;
  min-height: 100px;
  resize: vertical;
  transition: all 0.3s ease;
  background: ${props => props.disabled ? '#f8fafc' : 'white'};
  width: 100%;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
    transform: translateY(-1px);
  }

  &:disabled {
    background: #f8fafc;
    color: #6b7280;
    cursor: not-allowed;
  }
`;

const ErrorText = styled.span`
  color: #ef4444;
  font-size: 0.75rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const SuccessText = styled.span`
  color: #16a34a;
  font-size: 0.75rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  padding-top: 2rem;
  border-top: 1px solid #e2e8f0;
`;

const SaveButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #10b981, #059669);
  background-size: 200% 200%;
  animation: ${gradientShift} 3s ease infinite;
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);

    &::before {
      left: 100%;
    }
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
    animation: none;
  }
`;

const CancelButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: #f8fafc;
  border: 1px solid #d1d5db;
  border-radius: 0.75rem;
  color: #374151;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #f1f5f9;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }
`;

const LoadingSpinner = styled.div`
  width: 1rem;
  height: 1rem;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastActive, setLastActive] = useState('Just now');

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    watch,
    setError,
    clearErrors
  } = useForm({
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      businessName: user?.businessName || '',
      businessType: user?.businessType || '',
      website: user?.website || '',
      timezone: user?.timezone || 'UTC',
      notifications: user?.notifications || true,
      language: user?.language || 'en',
      bio: user?.bio || '',
      address: {
        street: user?.address?.street || '',
        city: user?.address?.city || '',
        state: user?.address?.state || '',
        zipCode: user?.address?.zipCode || '',
        country: user?.address?.country || '',
      }
    },
    mode: 'onChange'
  });

  // Simulate real-time activity updates
  useEffect(() => {
    const activities = ['Just now', '2 minutes ago', '5 minutes ago', '10 minutes ago'];
    const interval = setInterval(() => {
      setLastActive(activities[Math.floor(Math.random() * activities.length)]);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const onSubmit = async (formData) => {
    setIsLoading(true);
    try {
      const emailChanged = formData.email !== user.email;
      
      const updateData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        website: formData.website,
        timezone: formData.timezone,
        notifications: formData.notifications,
        language: formData.language,
        bio: formData.bio,
        emailChanged,
        ...(user.userType === 'retailer' || user.userType === 'distributor' ? {
          businessName: formData.businessName,
          businessType: formData.businessType
        } : {}),
        address: {
          street: formData.address?.street || '',
          city: formData.address?.city || '',
          state: formData.address?.state || '',
          zipCode: formData.address?.zipCode || '',
          country: formData.address?.country || ''
        }
      };
      
      const result = await updateProfile(updateData);
      
      if (result.success) {
        toast.success('Profile updated successfully!', {
          style: {
            background: '#f0fdf4',
            color: '#166534',
            border: '1px solid #dcfce7'
          }
        });
        
        if (emailChanged) {
          toast('Please check your email to verify your new email address', {
            icon: '✉️',
            style: {
              background: '#eff6ff',
              color: '#1e40af',
              border: '1px solid #dbeafe'
            }
          });
        }
        
        setIsEditing(false);
      } else {
        if (result.field) {
          setError(result.field, {
            type: 'server',
            message: result.message
          });
        }
        
        toast.error(result.message || 'Failed to update profile', {
          style: {
            background: '#fef2f2',
            color: '#dc2626',
            border: '1px solid #fecaca'
          }
        });
      }
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error('An error occurred while updating profile. Please try again.', {
        style: {
          background: '#fef2f2',
          color: '#dc2626',
          border: '1px solid #fecaca'
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = () => {
    reset({
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      email: user.email || '',
      phone: user.phone || '',
      businessName: user.businessName || '',
      businessType: user.businessType || '',
      website: user.website || '',
      timezone: user.timezone || 'UTC',
      notifications: user.notifications !== undefined ? user.notifications : true,
      language: user.language || 'en',
      bio: user.bio || '',
      address: {
        street: user.address?.street || '',
        city: user.address?.city || '',
        state: user.address?.state || '',
        zipCode: user.address?.zipCode || '',
        country: user.address?.country || ''
      }
    });
    setIsEditing(true);
    clearErrors();
  };

  const handleCancel = () => {
    setIsEditing(false);
    reset();
  };

  if (!user) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: '#f8fafc'
      }}>
        <LoadingSpinner style={{ width: '2rem', height: '2rem', borderTopColor: '#3b82f6' }} />
      </div>
    );
  }

  return (
    <ProfileContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>Account Profile</HeroTitle>
          <HeroSubtitle>
            Manage your professional identity and business information
          </HeroSubtitle>
          <ActivityIndicator>
            <ActivityDot />
            <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>Active {lastActive}</span>
          </ActivityIndicator>
        </HeroContent>
      </HeroSection>

      {/* Content Section */}
      <ContentSection>
        <Container>
          <ProfileGrid>
            {/* Sidebar */}
            <Sidebar>
              <ProfileAvatar>
                {user.firstName?.[0]}{user.lastName?.[0]}
              </ProfileAvatar>
              <div style={{ textAlign: 'center' }}>
                <ProfileName>
                  {user.firstName} {user.lastName}
                </ProfileName>
                <ProfileRole>
                  {user.userType}
                </ProfileRole>
              </div>
              
              <VerificationStatus>
                <StatusItem>
                  <StatusIcon verified={user.isEmailVerified}>
                    {user.isEmailVerified ? <BadgeCheck size={16} /> : <Clock size={16} />}
                  </StatusIcon>
                  <StatusText>
                    <StatusLabel>Email Verification</StatusLabel>
                    <StatusValue>
                      {user.isEmailVerified ? 'Verified' : 'Pending'}
                    </StatusValue>
                  </StatusText>
                </StatusItem>
                <StatusItem>
                  <StatusIcon verified={user.isPhoneVerified}>
                    {user.isPhoneVerified ? <BadgeCheck size={16} /> : <Clock size={16} />}
                  </StatusIcon>
                  <StatusText>
                    <StatusLabel>Phone Verification</StatusLabel>
                    <StatusValue>
                      {user.isPhoneVerified ? 'Verified' : 'Pending'}
                    </StatusValue>
                  </StatusText>
                </StatusItem>
              </VerificationStatus>

              <ProfileStats>
                <StatItem delay="0.1s">
                  <StatLabel>
                    <Activity size={16} />
                    Account Status
                  </StatLabel>
                  <StatValue style={{ color: '#10b981' }}>Active</StatValue>
                </StatItem>
                <StatItem delay="0.2s">
                  <StatLabel>
                    <Calendar size={16} />
                    Member Since
                  </StatLabel>
                  <StatValue>
                    {user.createdAt ? new Date(user.createdAt).getFullYear() : '2024'}
                  </StatValue>
                </StatItem>
                <StatItem delay="0.3s">
                  <StatLabel>
                    <ShieldCheck size={16} />
                    Security Level
                  </StatLabel>
                  <StatValue style={{ color: '#3b82f6' }}>High</StatValue>
                </StatItem>
                <StatItem delay="0.4s">
                  <StatLabel>
                    <TrendingUp size={16} />
                    Profile Complete
                  </StatLabel>
                  <StatValue style={{ color: '#f59e0b' }}>85%</StatValue>
                </StatItem>
              </ProfileStats>
            </Sidebar>

            {/* Main Content */}
            <MainContent>
              <SectionHeader>
                <SectionTitle>
                  <User size={24} />
                  Profile Information
                </SectionTitle>
                {!isEditing && (
                  <EditButton onClick={handleEdit}>
                    <Edit3 size={18} />
                    Edit Profile
                  </EditButton>
                )}
              </SectionHeader>

              <Form onSubmit={handleSubmit(onSubmit)}>
                {/* Personal Information Section */}
                <FormSection delay="0.1s">
                  <SectionTitleSmall>
                    <User size={20} />
                    Personal Information
                  </SectionTitleSmall>
                  <FormRow>
                    <FormGroup delay="0.2s">
                      <Label htmlFor="firstName">
                        <User size={16} />
                        First Name
                      </Label>
                      <InputWrapper>
                        <Input
                          id="firstName"
                          type="text"
                          disabled={!isEditing}
                          error={errors.firstName}
                          {...register('firstName', {
                            required: 'First name is required',
                            minLength: {
                              value: 2,
                              message: 'First name must be at least 2 characters',
                            },
                          })}
                        />
                      </InputWrapper>
                      {errors.firstName ? (
                        <ErrorText>
                          <Shield size={12} />
                          {errors.firstName.message}
                        </ErrorText>
                      ) : (
                        <SuccessText>
                          <CheckCircle size={12} />
                          Looks good
                        </SuccessText>
                      )}
                    </FormGroup>

                    <FormGroup delay="0.3s">
                      <Label htmlFor="lastName">
                        <User size={16} />
                        Last Name
                      </Label>
                      <InputWrapper>
                        <Input
                          id="lastName"
                          type="text"
                          disabled={!isEditing}
                          error={errors.lastName}
                          {...register('lastName', {
                            required: 'Last name is required',
                            minLength: {
                              value: 2,
                              message: 'Last name must be at least 2 characters',
                            },
                          })}
                        />
                      </InputWrapper>
                      {errors.lastName ? (
                        <ErrorText>
                          <Shield size={12} />
                          {errors.lastName.message}
                        </ErrorText>
                      ) : (
                        <SuccessText>
                          <CheckCircle size={12} />
                          Looks good
                        </SuccessText>
                      )}
                    </FormGroup>
                  </FormRow>

                  <FormRow>
                    <FormGroup delay="0.4s">
                      <Label htmlFor="email">
                        <Mail size={16} />
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        disabled={!isEditing || isLoading}
                        error={errors.email}
                        {...register('email', { 
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          }
                        })}
                      />
                      {errors.email && (
                        <ErrorText>
                          <Shield size={12} />
                          {errors.email.message}
                        </ErrorText>
                      )}
                    </FormGroup>

                    <FormGroup delay="0.5s">
                      <Label htmlFor="phone">
                        <Phone size={16} />
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        disabled={!isEditing || isLoading}
                        error={errors.phone}
                        {...register('phone', {
                          pattern: {
                            value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/,
                            message: 'Invalid phone number'
                          }
                        })}
                      />
                      {errors.phone && (
                        <ErrorText>
                          <Shield size={12} />
                          {errors.phone.message}
                        </ErrorText>
                      )}
                    </FormGroup>
                  </FormRow>

                  <FormGroup delay="0.6s">
                    <Label htmlFor="bio">
                      <User size={16} />
                      Bio
                    </Label>
                    <TextArea
                      id="bio"
                      disabled={!isEditing}
                      placeholder="Tell us about yourself..."
                      {...register('bio', {
                        maxLength: {
                          value: 500,
                          message: 'Bio cannot exceed 500 characters'
                        }
                      })}
                    />
                    {errors.bio && (
                      <ErrorText>
                        <Shield size={12} />
                        {errors.bio.message}
                      </ErrorText>
                    )}
                  </FormGroup>
                </FormSection>

                {/* Business Information Section */}
                {(user.userType === 'retailer' || user.userType === 'distributor') && (
                  <FormSection delay="0.2s">
                    <SectionTitleSmall>
                      <Building size={20} />
                      Business Information
                    </SectionTitleSmall>
                    <FormRow>
                      <FormGroup delay="0.3s">
                        <Label htmlFor="businessName">
                          <Building size={16} />
                          Business Name
                        </Label>
                        <Input
                          id="businessName"
                          type="text"
                          disabled={!isEditing || isLoading}
                          error={errors.businessName}
                          {...register('businessName', {
                            minLength: {
                              value: 2,
                              message: 'Business name must be at least 2 characters'
                            },
                            maxLength: {
                              value: 100,
                              message: 'Business name cannot exceed 100 characters'
                            }
                          })}
                        />
                        {errors.businessName && (
                          <ErrorText>
                            <Shield size={12} />
                            {errors.businessName.message}
                          </ErrorText>
                        )}
                      </FormGroup>

                      <FormGroup delay="0.4s">
                        <Label htmlFor="businessType">
                          <Settings size={16} />
                          Business Type
                        </Label>
                        <InputWrapper>
                          <Select
                            id="businessType"
                            disabled={!isEditing}
                            error={errors.businessType}
                            {...register('businessType')}
                          >
                            <option value="">Select business type</option>
                            <option value="grocery">Grocery Store</option>
                            <option value="electronics">Electronics</option>
                            <option value="clothing">Clothing & Apparel</option>
                            <option value="pharmacy">Pharmacy</option>
                            <option value="general">General Store</option>
                            <option value="other">Other</option>
                          </Select>
                        </InputWrapper>
                        {errors.businessType && (
                          <ErrorText>
                            <Shield size={12} />
                            {errors.businessType.message}
                          </ErrorText>
                        )}
                      </FormGroup>
                    </FormRow>

                    <FormGroup delay="0.5s">
                      <Label htmlFor="website">
                        <Globe size={16} />
                        Website
                      </Label>
                      <Input
                        id="website"
                        type="url"
                        disabled={!isEditing}
                        placeholder="https://example.com"
                        {...register('website', {
                          pattern: {
                            value: /^https?:\/\/.+\..+/,
                            message: 'Please enter a valid website URL'
                          }
                        })}
                      />
                      {errors.website && (
                        <ErrorText>
                          <Shield size={12} />
                          {errors.website.message}
                        </ErrorText>
                      )}
                    </FormGroup>
                  </FormSection>
                )}

                {/* Address Information Section */}
                <FormSection delay="0.3s">
                  <SectionTitleSmall>
                    <MapPin size={20} />
                    Address Information
                  </SectionTitleSmall>
                  <FormGroup delay="0.4s">
                    <Label htmlFor="street">
                      <MapPin size={16} />
                      Street Address
                    </Label>
                    <Input
                      id="street"
                      type="text"
                      disabled={!isEditing}
                      {...register('address.street')}
                    />
                  </FormGroup>
                  <FormRow>
                    <FormGroup delay="0.5s">
                      <Label htmlFor="city">
                        <MapPin size={16} />
                        City
                      </Label>
                      <InputWrapper>
                        <Input
                          id="city"
                          type="text"
                          disabled={!isEditing}
                          error={errors.address?.city}
                          {...register('address.city', {
                            minLength: {
                              value: 2,
                              message: 'City must be at least 2 characters',
                            },
                          })}
                        />
                      </InputWrapper>
                      {errors.address?.city && (
                        <ErrorText>
                          <Shield size={12} />
                          {errors.address.city.message}
                        </ErrorText>
                      )}
                    </FormGroup>

                    <FormGroup delay="0.6s">
                      <Label htmlFor="state">
                        <MapPin size={16} />
                        State
                      </Label>
                      <InputWrapper>
                        <Input
                          id="state"
                          type="text"
                          disabled={!isEditing}
                          error={errors.address?.state}
                          {...register('address.state', {
                            minLength: {
                              value: 2,
                              message: 'State must be at least 2 characters',
                            },
                          })}
                        />
                      </InputWrapper>
                      {errors.address?.state && (
                        <ErrorText>
                          <Shield size={12} />
                          {errors.address.state.message}
                        </ErrorText>
                      )}
                    </FormGroup>
                  </FormRow>
                  <FormRow>
                    <FormGroup delay="0.7s" style={{ maxWidth: '200px' }}>
                      <Label htmlFor="zipCode">
                        <MapPin size={16} />
                        ZIP Code
                      </Label>
                      <InputWrapper>
                        <Input
                          id="zipCode"
                          type="text"
                          disabled={!isEditing}
                          error={errors.address?.zipCode}
                          {...register('address.zipCode', {
                            minLength: {
                              value: 5,
                              message: 'ZIP code must be at least 5 characters',
                            },
                          })}
                        />
                      </InputWrapper>
                      {errors.address?.zipCode && (
                        <ErrorText>
                          <Shield size={12} />
                          {errors.address.zipCode.message}
                        </ErrorText>
                      )}
                    </FormGroup>

                    <FormGroup delay="0.8s">
                      <Label htmlFor="country">
                        <Globe size={16} />
                        Country
                      </Label>
                      <Input
                        id="country"
                        type="text"
                        disabled={!isEditing}
                        {...register('address.country')}
                      />
                    </FormGroup>
                  </FormRow>
                </FormSection>

                {/* Preferences Section */}
                <FormSection delay="0.4s">
                  <SectionTitleSmall>
                    <Settings size={20} />
                    Preferences
                  </SectionTitleSmall>
                  <FormRow>
                    <FormGroup delay="0.5s">
                      <Label htmlFor="timezone">
                        <Clock size={16} />
                        Timezone
                      </Label>
                      <Select
                        id="timezone"
                        disabled={!isEditing}
                        {...register('timezone')}
                      >
                        <option value="UTC">UTC</option>
                        <option value="EST">Eastern Time (EST)</option>
                        <option value="PST">Pacific Time (PST)</option>
                        <option value="CST">Central Time (CST)</option>
                        <option value="GMT">Greenwich Mean Time (GMT)</option>
                      </Select>
                    </FormGroup>

                    <FormGroup delay="0.6s">
                      <Label htmlFor="language">
                        <Globe size={16} />
                        Language
                      </Label>
                      <Select
                        id="language"
                        disabled={!isEditing}
                        {...register('language')}
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                        <option value="zh">Chinese</option>
                      </Select>
                    </FormGroup>
                  </FormRow>
                  <FormGroup delay="0.7s">
                    <Label htmlFor="notifications">
                      <Bell size={16} />
                      Email Notifications
                    </Label>
                    <Select
                      id="notifications"
                      disabled={!isEditing}
                      {...register('notifications')}
                    >
                      <option value={true}>Enabled</option>
                      <option value={false}>Disabled</option>
                    </Select>
                  </FormGroup>
                </FormSection>

                {isEditing && (
                  <ActionButtons>
                    <SaveButton type="submit" disabled={isLoading || !isDirty}>
                      {isLoading ? (
                        <>
                          <LoadingSpinner />
                          Saving Changes...
                        </>
                      ) : (
                        <>
                          <Save size={18} />
                          Save Changes
                        </>
                      )}
                    </SaveButton>
                    <CancelButton type="button" onClick={handleCancel}>
                      Cancel
                    </CancelButton>
                  </ActionButtons>
                )}
              </Form>
            </MainContent>
          </ProfileGrid>
        </Container>
      </ContentSection>
    </ProfileContainer>
  );
};

export default Profile;
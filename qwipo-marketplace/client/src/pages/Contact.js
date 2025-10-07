import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Users, Zap, Sparkles, MessageSquare, CheckCircle } from 'lucide-react';
import styled, { keyframes, css } from 'styled-components';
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

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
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

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: 200px 0;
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

// Particle Background
const ParticleBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
`;

const Particle = styled.div`
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  animation: ${float} 3s ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};
`;

// Real-time Support Status
const SupportStatus = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: ${fadeInUp} 0.6s ease-out;
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  font-weight: 600;
  
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${props => props.online ? '#10b981' : '#ef4444'};
    animation: ${pulse} 2s ease-in-out infinite;
  }
`;

const ResponseTime = styled.div`
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ContactContainer = styled.div`
  min-height: calc(100vh - 4rem);
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
`;

const SuccessBanner = styled.div`
  margin-bottom: 1.5rem;
  padding: 1.25rem 1.5rem;
  border: 1px solid #10b981;
  background: linear-gradient(135deg, #ecfdf5, #d1fae5);
  color: #065f46;
  border-radius: 1rem;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.15);
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  animation: ${fadeInUp} 0.5s ease-out;
  
  svg {
    color: #10b981;
  }
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-size: 200% 200%;
  animation: ${gradientShift} 8s ease infinite;
  color: #ffffff;
  padding: 5rem 0;
  text-align: center;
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
  z-index: 1;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
  animation: ${fadeInUp} 0.8s ease-out;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.95);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  font-weight: 300;
  animation: ${fadeInUp} 1s ease-out;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ContactSection = styled.section`
  padding: 5rem 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 3rem;
  align-items: start;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ContactInfo = styled.div`
  h2 {
    font-size: 2.25rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: #1e293b;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: ${fadeInUp} 0.6s ease-out;
  }

  p {
    color: #64748b;
    margin-bottom: 2rem;
    line-height: 1.7;
    font-size: 1.1rem;
    animation: ${fadeInUp} 0.8s ease-out;
  }
`;

const ContactCard = styled.div`
  background: white;
  border-radius: 1.25rem;
  padding: 2.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
  border: 1px solid #f1f5f9;
  position: relative;
  overflow: hidden;
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || '0s'};

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);

    &::before {
      transform: scaleX(1);
    }
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

const ContactCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
`;

const ContactIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 1rem;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;

  ${ContactCard}:hover & {
    transform: scale(1.1) rotate(5deg);
  }
`;

const ContactCardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
`;

const ContactCardContent = styled.div`
  color: #64748b;
  line-height: 1.7;
  
  p {
    margin-bottom: 0.5rem;
    transition: color 0.3s ease;
    
    &:last-child {
      margin-bottom: 0;
    }
  }

  ${ContactCard}:hover & p {
    color: #374151;
  }
`;

const ContactForm = styled.form`
  background: white;
  border-radius: 1.5rem;
  padding: 2.5rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid #f1f5f9;
  position: relative;
  overflow: hidden;
  animation: ${fadeInUp} 0.6s ease-out;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2, #ff6b6b);
    background-size: 200% 200%;
    animation: ${gradientShift} 3s ease infinite;
  }
`;

const ImagePanel = styled.div`
  background: #ffffff;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid #f1f5f9;
  height: 100%;
  position: relative;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const PanelImg = styled.img`
  width: 100%;
  height: 100%;
  min-height: 500px;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
  
  &:hover {
    transform: scale(1.05);
  }
  
  @media (max-width: 968px) {
    min-height: 300px;
  }
`;

const FormTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: #1e293b;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  svg {
    color: #667eea;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.75rem;
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || '0s'};
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: #374151;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const RequiredStar = styled.span`
  color: #ef4444;
  font-size: 1.2rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.75rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #fafafa;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #667eea;
    background: white;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
    transform: translateY(-2px);
  }

  &.error {
    border-color: #ef4444;
    box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.75rem;
  font-size: 1rem;
  min-height: 140px;
  resize: vertical;
  transition: all 0.3s ease;
  background: #fafafa;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #667eea;
    background: white;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
    transform: translateY(-2px);
  }

  &.error {
    border-color: #ef4444;
    box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.75rem;
  font-size: 1rem;
  background: #fafafa;
  transition: all 0.3s ease;
  cursor: pointer;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #667eea;
    background: white;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
    transform: translateY(-2px);
  }

  &.error {
    border-color: #ef4444;
    box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
  }
`;

const ErrorText = styled.span`
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: 0.5rem;
  display: block;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 1.25rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-size: 200% 200%;
  animation: ${gradientShift} 3s ease infinite;
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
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
    transform: translateY(-3px);
    box-shadow: 0 15px 30px rgba(102, 126, 234, 0.4);

    &::before {
      left: 100%;
    }
  }

  &:active:not(:disabled) {
    transform: translateY(-1px);
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
    animation: none;
  }
`;

const LoadingSpinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const FAQSection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  position: relative;
`;

const FAQContainer = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const FAQTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
  color: #1e293b;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${fadeInUp} 0.6s ease-out;
`;

const FAQItem = styled.div`
  margin-bottom: 1.5rem;
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || '0s'};

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  }
`;

const FAQQuestion = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
  line-height: 1.4;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  svg {
    color: #667eea;
    flex-shrink: 0;
  }
`;

const FAQAnswer = styled.p`
  color: #64748b;
  line-height: 1.7;
  margin: 0;
  font-size: 1.05rem;
`;

// Real-time support agents component
const SupportAgents = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
`;

const AgentCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 1rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
  animation: ${fadeInUp} 0.6s ease-out;
`;

const AgentAvatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  margin: 0 auto 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 1.25rem;
`;

const AgentName = styled.h4`
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.25rem;
`;

const AgentStatus = styled.div`
  font-size: 0.875rem;
  color: ${props => props.online ? '#10b981' : '#64748b'};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${props => props.online ? '#10b981' : '#64748b'};
    animation: ${props => props.online ? pulse : 'none'} 2s ease-in-out infinite;
  }
`;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [supportOnline, setSupportOnline] = useState(true);
  const [responseTime, setResponseTime] = useState('2-4 hours');
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  // Generate particles for background
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 5
  }));

  // Simulate real-time support status
  useEffect(() => {
    const interval = setInterval(() => {
      setSupportOnline(Math.random() > 0.1); // 90% chance online
      setResponseTime(['2-4 hours', '1-2 hours', '30-60 minutes'][Math.floor(Math.random() * 3)]);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Contact form data:', data);
      toast.success('Message sent successfully!');
      setSent(true);
      setTimeout(() => setSent(false), 3000);
      reset();
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const supportAgents = [
    { name: 'Sarah Chen', online: true },
    { name: 'Mike Rodriguez', online: true },
    { name: 'Emily Watson', online: false },
    { name: 'Alex Thompson', online: true }
  ];

  return (
    <ContactContainer>
      {/* Hero Section */}
      <HeroSection>
        <ParticleBackground>
          {particles.map(particle => (
            <Particle
              key={particle.id}
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDelay: `${particle.delay}s`
              }}
            />
          ))}
        </ParticleBackground>
        <HeroContent>
          <HeroTitle>Get in Touch</HeroTitle>
          <HeroSubtitle>
            Have questions? We're here to help. Reach out to our team and 
            we'll get back to you as soon as possible.
          </HeroSubtitle>
          
          <SupportStatus>
            <StatusIndicator online={supportOnline}>
              {supportOnline ? 'Support Team Online' : 'Support Team Offline'}
            </StatusIndicator>
            <ResponseTime>
              <Clock size={16} />
              Avg. response: {responseTime}
            </ResponseTime>
          </SupportStatus>
        </HeroContent>
      </HeroSection>

      {/* Contact Section */}
      <ContactSection>
        <Container>
          <ContactGrid>
            <ContactForm onSubmit={handleSubmit(onSubmit)}>
              {sent && (
                <SuccessBanner>
                  <CheckCircle size={20} />
                  Message sent successfully! We'll get back to you soon.
                </SuccessBanner>
              )}
              <FormTitle>
                <MessageSquare size={24} />
                Send us a Message
              </FormTitle>
              
              <FormGroup delay="0.1s">
                <Label htmlFor="name">
                  Full Name <RequiredStar>*</RequiredStar>
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  className={errors.name ? 'error' : ''}
                  {...register('name', {
                    required: 'Name is required',
                    minLength: {
                      value: 2,
                      message: 'Name must be at least 2 characters',
                    },
                  })}
                />
                {errors.name && (
                  <ErrorText>
                    <Zap size={14} />
                    {errors.name.message}
                  </ErrorText>
                )}
              </FormGroup>

              <FormRow>
                <FormGroup delay="0.2s">
                  <Label htmlFor="email">
                    Email Address <RequiredStar>*</RequiredStar>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className={errors.email ? 'error' : ''}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address',
                      },
                    })}
                  />
                  {errors.email && (
                    <ErrorText>
                      <Zap size={14} />
                      {errors.email.message}
                    </ErrorText>
                  )}
                </FormGroup>

                <FormGroup delay="0.3s">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone"
                    {...register('phone')}
                  />
                </FormGroup>
              </FormRow>

              <FormGroup delay="0.4s">
                <Label htmlFor="subject">
                  Subject <RequiredStar>*</RequiredStar>
                </Label>
                <Select
                  id="subject"
                  className={errors.subject ? 'error' : ''}
                  {...register('subject', {
                    required: 'Subject is required',
                  })}
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="business">Business Partnership</option>
                  <option value="billing">Billing Question</option>
                  <option value="feature">Feature Request</option>
                  <option value="other">Other</option>
                </Select>
                {errors.subject && (
                  <ErrorText>
                    <Zap size={14} />
                    {errors.subject.message}
                  </ErrorText>
                )}
              </FormGroup>

              <FormGroup delay="0.5s">
                <Label htmlFor="message">
                  Message <RequiredStar>*</RequiredStar>
                </Label>
                <TextArea
                  id="message"
                  placeholder="Tell us how we can help you..."
                  className={errors.message ? 'error' : ''}
                  {...register('message', {
                    required: 'Message is required',
                    minLength: {
                      value: 10,
                      message: 'Message must be at least 10 characters',
                    },
                  })}
                />
                {errors.message && (
                  <ErrorText>
                    <Zap size={14} />
                    {errors.message.message}
                  </ErrorText>
                )}
              </FormGroup>

              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <LoadingSpinner />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                    <Sparkles size={16} />
                  </>
                )}
              </SubmitButton>
            </ContactForm>

            <ImagePanel>
              <PanelImg 
                alt="Customer support" 
                src="https://images.unsplash.com/photo-1601933470928-c0c8e0b1b2d1?w=1600&auto=format&fit=crop" 
              />
            </ImagePanel>
          </ContactGrid>
          
          {/* Contact info cards below form+image */}
          <div style={{ marginTop: '4rem' }}>
            <ContactInfo>
              <h2>Contact Information</h2>
              <p>
                We're always happy to hear from our users. Whether you have 
                questions, feedback, or need support, we're here to help.
              </p>
            </ContactInfo>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <ContactCard delay="0.1s">
                <ContactCardHeader>
                  <ContactIcon>
                    <Mail size={22} />
                  </ContactIcon>
                  <ContactCardTitle>Email Us</ContactCardTitle>
                </ContactCardHeader>
                <ContactCardContent>
                  <p>support@qwipo-marketplace.com</p>
                  <p>business@qwipo-marketplace.com</p>
                  <p>We typically respond within 24 hours</p>
                </ContactCardContent>
              </ContactCard>

              <ContactCard delay="0.2s">
                <ContactCardHeader>
                  <ContactIcon>
                    <Phone size={22} />
                  </ContactIcon>
                  <ContactCardTitle>Call Us</ContactCardTitle>
                </ContactCardHeader>
                <ContactCardContent>
                  <p>+1 (555) 123-4567</p>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                  <p>Saturday: 10:00 AM - 4:00 PM EST</p>
                </ContactCardContent>
              </ContactCard>

              <ContactCard delay="0.3s">
                <ContactCardHeader>
                  <ContactIcon>
                    <MapPin size={22} />
                  </ContactIcon>
                  <ContactCardTitle>Visit Us</ContactCardTitle>
                </ContactCardHeader>
                <ContactCardContent>
                  <p>123 Business District</p>
                  <p>Tech City, TC 12345</p>
                  <p>United States</p>
                </ContactCardContent>
              </ContactCard>

              <ContactCard delay="0.4s">
                <ContactCardHeader>
                  <ContactIcon>
                    <Clock size={22} />
                  </ContactIcon>
                  <ContactCardTitle>Business Hours</ContactCardTitle>
                </ContactCardHeader>
                <ContactCardContent>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </ContactCardContent>
              </ContactCard>
            </div>

            {/* Real-time Support Agents */}
            <div style={{ marginTop: '3rem' }}>
              <ContactInfo>
                <h2>Our Support Team</h2>
                <p>Meet our dedicated support agents ready to assist you</p>
              </ContactInfo>
              <SupportAgents>
                {supportAgents.map((agent, index) => (
                  <AgentCard key={index}>
                    <AgentAvatar>
                      {agent.name.split(' ').map(n => n[0]).join('')}
                    </AgentAvatar>
                    <AgentName>{agent.name}</AgentName>
                    <AgentStatus online={agent.online}>
                      {agent.online ? 'Online' : 'Offline'}
                    </AgentStatus>
                  </AgentCard>
                ))}
              </SupportAgents>
            </div>
          </div>
        </Container>
      </ContactSection>

      {/* FAQ Section */}
      <FAQSection>
        <FAQContainer>
          <FAQTitle>Frequently Asked Questions</FAQTitle>
          
          <FAQItem delay="0.1s">
            <FAQQuestion>
              <Zap size={18} />
              How do I get started with Qwipo Marketplace?
            </FAQQuestion>
            <FAQAnswer>
              Simply create an account by clicking the "Sign Up" button, choose your account type 
              (Retailer, Distributor, or Admin), and complete your profile. You'll be ready to 
              start exploring and connecting with other businesses in minutes.
            </FAQAnswer>
          </FAQItem>

          <FAQItem delay="0.2s">
            <FAQQuestion>
              <Zap size={18} />
              What makes Qwipo different from other marketplaces?
            </FAQQuestion>
            <FAQAnswer>
              Qwipo uses advanced AI technology to provide personalized recommendations, intelligent 
              search capabilities, and predictive analytics. We also offer a comprehensive loyalty 
              program and real-time communication features to enhance your business experience.
            </FAQAnswer>
          </FAQItem>

          <FAQItem delay="0.3s">
            <FAQQuestion>
              <Zap size={18} />
              Is there a cost to use Qwipo Marketplace?
            </FAQQuestion>
            <FAQAnswer>
              We offer both free and premium plans. The free plan includes basic features and access 
              to the marketplace. Premium plans offer advanced AI features, priority support, and 
              additional business tools. Contact our sales team for detailed pricing information.
            </FAQAnswer>
          </FAQItem>

          <FAQItem delay="0.4s">
            <FAQQuestion>
              <Zap size={18} />
              How secure is my business data?
            </FAQQuestion>
            <FAQAnswer>
              Security is our top priority. We use enterprise-grade encryption, secure data storage, 
              and follow industry best practices to protect your information. We're also compliant 
              with major data protection regulations.
            </FAQAnswer>
          </FAQItem>

          <FAQItem delay="0.5s">
            <FAQQuestion>
              <Zap size={18} />
              Can I integrate Qwipo with my existing systems?
            </FAQQuestion>
            <FAQAnswer>
              Yes! We provide comprehensive APIs and integration tools that allow you to connect 
              Qwipo with your existing inventory management, CRM, and other business systems. 
              Our technical team can help you set up these integrations.
            </FAQAnswer>
          </FAQItem>

          <FAQItem delay="0.6s">
            <FAQQuestion>
              <Zap size={18} />
              What kind of support do you offer?
            </FAQQuestion>
            <FAQAnswer>
              We offer 24/7 customer support through multiple channels including email, phone, and 
              live chat. Premium users get priority support and dedicated account managers. We also 
              provide comprehensive documentation and training resources.
            </FAQAnswer>
          </FAQItem>
        </FAQContainer>
      </FAQSection>
    </ContactContainer>
  );
};

export default Contact;
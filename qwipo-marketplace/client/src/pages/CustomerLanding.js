import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  TrendingUp, 
  Gift, 
  Shield, 
  Zap, 
  ShoppingBag, 
  Users, 
  Award,
  Sparkles,
  Target,
  BarChart3,
  CheckCircle,
  Star,
  ArrowUpRight,
  Building,
  Globe,
  Clock,
  Play,
  Pause
} from 'lucide-react';
import styled, { keyframes } from 'styled-components';

// Animations
const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(37, 99, 235, 0.3); }
  50% { box-shadow: 0 0 40px rgba(37, 99, 235, 0.6); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const slideIn = keyframes`
  from { 
    opacity: 0;
    transform: translateY(30px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const LandingContainer = styled.div`
  min-height: 100vh;
  background: #ffffff;
  overflow-x: hidden;
`;

const HeroSection = styled.section`
  position: relative;
  background: linear-gradient(135deg, #1e293b 0%, #334155 50%, #1e40af 100%);
  background-size: 400% 400%;
  animation: ${gradientShift} 15s ease infinite;
  color: white;
  padding: 6rem 0 4rem;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 80%, rgba(30, 64, 175, 0.4) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(30, 64, 175, 0.3) 0%, transparent 50%);
  }
`;

const HeroContent = styled.div`
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  text-align: center;
  z-index: 1;
  animation: ${slideIn} 1s ease-out;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
  color: #ffffff;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
  
  @media (max-width: 640px) {
    font-size: 2rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  margin-bottom: 3rem;
  opacity: 0.95;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  font-weight: 400;
  line-height: 1.6;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const HeroActions = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 4rem;
`;

const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: #2563eb;
  color: white;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4);
  animation: ${glow} 3s ease-in-out infinite;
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
    transition: 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
  
  &:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 12px 35px rgba(37, 99, 235, 0.6);
    background: #1d4ed8;
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: transparent;
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.8);
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(255, 255, 255, 0.2);
  }
`;

const StatsSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 4rem;
`;

const StatItem = styled.div`
  text-align: center;
  padding: 2rem 1.5rem;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
  animation: ${float} 6s ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};
  
  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.5);
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  background: linear-gradient(135deg, #ffffff, #dbeafe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const StatLabel = styled.div`
  font-size: 0.95rem;
  opacity: 0.9;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const FeaturesSection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%);
  position: relative;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
  color: #1e293b;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
    border-radius: 2px;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.125rem;
  text-align: center;
  margin-bottom: 4rem;
  color: #64748b;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  font-weight: 500;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  margin-bottom: 4rem;
`;

const FeatureCard = styled.div`
  padding: 2.5rem 2rem;
  background: white;
  border-radius: 20px;
  box-shadow: 
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06),
    inset 0 0 0 1px rgba(255, 255, 255, 0.8);
  border: 1px solid #e2e8f0;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 
      0 25px 50px -12px rgba(0, 0, 0, 0.25),
      inset 0 0 0 1px rgba(255, 255, 255, 0.9);
    
    &::before {
      transform: scaleX(1);
    }
  }
`;

const FeatureIcon = styled.div`
  width: 70px;
  height: 70px;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #1e293b, #334155);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: all 0.3s ease;
  
  ${FeatureCard}:hover & {
    transform: scale(1.1) rotate(5deg);
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
  }
`;

const FeatureTitle = styled.h3`
  font-size: 1.375rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #1e293b;
  position: relative;
`;

const FeatureDescription = styled.p`
  color: #64748b;
  line-height: 1.7;
  font-size: 1.05rem;
`;

const TestimonialSection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: white;
  position: relative;
`;

const TestimonialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
  margin-top: 3rem;
`;

const TestimonialCard = styled.div`
  padding: 2.5rem 2rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(20px);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-5px);
    border-color: rgba(255, 255, 255, 0.4);
    
    &::before {
      opacity: 1;
    }
  }
`;

const TestimonialText = styled.p`
  color: #e2e8f0;
  line-height: 1.7;
  margin-bottom: 1.5rem;
  font-size: 1.05rem;
  position: relative;
  z-index: 1;
`;

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
  z-index: 1;
`;

const AuthorAvatar = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1.125rem;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
`;

const AuthorInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const AuthorName = styled.div`
  font-weight: 700;
  color: #ffffff;
  font-size: 1.125rem;
`;

const AuthorCompany = styled.div`
  font-size: 0.95rem;
  color: #cbd5e1;
  font-weight: 500;
`;

const CTASection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(135deg, #1e293b 0%, #334155 50%, #1e40af 100%);
  background-size: 400% 400%;
  animation: ${gradientShift} 15s ease infinite;
  color: white;
  text-align: center;
  position: relative;
`;

const CTAContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;
`;

const CTATitle = styled.h2`
  font-size: 2.75rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  
  @media (max-width: 768px) {
    font-size: 2.25rem;
  }
`;

const CTADescription = styled.p`
  font-size: 1.25rem;
  margin-bottom: 3rem;
  opacity: 0.95;
  line-height: 1.6;
  font-weight: 500;
`;

const TrustedBySection = styled.section`
  padding: 4rem 0;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  text-align: center;
  position: relative;
`;

const TrustedByTitle = styled.p`
  color: #64748b;
  font-weight: 700;
  margin-bottom: 2rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.875rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 2px;
    background: #2563eb;
    border-radius: 1px;
  }
`;

const TrustedByLogos = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3rem;
  flex-wrap: wrap;
`;

const LogoItem = styled.div`
  padding: 1.25rem 2rem;
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  color: #475569;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.1), transparent);
    transition: 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
  
  &:hover {
    border-color: #2563eb;
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(37, 99, 235, 0.15);
    color: #2563eb;
  }
`;

const BenefitsSection = styled.section`
  padding: 5rem 0;
  background: white;
  position: relative;
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 3rem;
  margin-top: 3rem;
`;

const BenefitCard = styled.div`
  text-align: center;
  padding: 3rem 1.5rem;
  background: white;
  border-radius: 20px;
  box-shadow: 
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 1px solid #f1f5f9;
  transition: all 0.4s ease;
  position: relative;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 
      0 25px 50px -12px rgba(0, 0, 0, 0.25),
      inset 0 0 0 1px rgba(255, 255, 255, 0.9);
  }
`;

const BenefitIcon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 2rem;
  background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #334155;
  transition: all 0.3s ease;
  
  ${BenefitCard}:hover & {
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
    color: white;
    transform: scale(1.1) rotate(5deg);
  }
`;

const BenefitTitle = styled.h3`
  font-size: 1.375rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #1e293b;
`;

const BenefitDescription = styled.p`
  color: #64748b;
  line-height: 1.7;
  font-size: 1.05rem;
`;

const LiveStatsBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 3rem;
  padding: 1.5rem 2rem;
  background: linear-gradient(135deg, #1e293b, #334155);
  color: white;
  font-weight: 600;
  border-radius: 12px;
  margin: 2rem auto;
  max-width: 1000px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const LiveStat = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.95rem;
`;

const LiveDot = styled.div`
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  animation: ${pulse} 2s ease-in-out infinite;
`;

const CustomerLanding = () => {
  const [liveStats, setLiveStats] = useState({
    activeUsers: 1242,
    transactions: 847,
    matches: 156
  });

  const features = [
    {
      icon: <Zap size={28} />,
      title: 'AI-Powered Matching',
      description: 'Intelligent algorithms connect retailers with the perfect distributors based on business needs and preferences.'
    },
    {
      icon: <TrendingUp size={28} />,
      title: 'Real-Time Analytics',
      description: 'Monitor market trends, track performance, and make data-driven decisions with comprehensive insights.'
    },
    {
      icon: <Shield size={28} />,
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and compliance standards ensure your business data remains protected.'
    },
    {
      icon: <BarChart3 size={28} />,
      title: 'Supply Chain Insights',
      description: 'Gain visibility into inventory levels, delivery times, and supplier performance metrics.'
    },
    {
      icon: <Gift size={28} />,
      title: 'Custom Pricing',
      description: 'Negotiate bulk pricing and access exclusive deals tailored to your business volume.'
    },
    {
      icon: <Award size={28} />,
      title: 'Quality Assurance',
      description: 'Verified suppliers and product quality checks ensure consistent business standards.'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Verified Businesses', delay: '0s' },
    { number: '$2B+', label: 'Annual Transactions', delay: '1.5s' },
    { number: '150+', label: 'Countries Served', delay: '3s' },
    { number: '99.7%', label: 'Satisfaction Rate', delay: '4.5s' }
  ];

  const testimonials = [
    {
      text: "Qwipo has streamlined our procurement process, reducing sourcing time by 60% while improving supplier quality.",
      author: "Sarah Chen",
      company: "Global Retail Partners",
      initial: "S"
    },
    {
      text: "The platform's analytics helped us identify new market opportunities we had completely overlooked.",
      author: "Marcus Rodriguez",
      company: "Enterprise Supply Co.",
      initial: "M"
    },
    {
      text: "Outstanding platform for B2B commerce. The supplier verification process gives us complete confidence.",
      author: "Emily Watson",
      company: "Premium Goods Network",
      initial: "E"
    }
  ];

  const benefits = [
    {
      icon: <Building size={32} />,
      title: 'Scale Efficiently',
      description: 'Grow your business with trusted partners and streamlined operations'
    },
    {
      icon: <Globe size={32} />,
      title: 'Global Reach',
      description: 'Access suppliers and buyers from across the world in one platform'
    },
    {
      icon: <Clock size={32} />,
      title: 'Save Time',
      description: 'Reduce procurement cycles and administrative overhead significantly'
    }
  ];

  // Simulate live stats updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 10),
        transactions: prev.transactions + Math.floor(Math.random() * 5),
        matches: prev.matches + Math.floor(Math.random() * 3)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <LandingContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>
            Enterprise-Grade B2B
            <span style={{ display: 'block', background: 'linear-gradient(135deg, #60a5fa, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginTop: '0.5rem' }}>
              Marketplace Platform
            </span>
          </HeroTitle>
          <HeroSubtitle>
            Connect with verified business partners, streamline procurement, and drive growth 
            with our intelligent B2B commerce platform built for scale.
          </HeroSubtitle>
          
          <LiveStatsBar>
            <LiveStat>
              <LiveDot />
              <span>{liveStats.activeUsers.toLocaleString()} Active Users</span>
            </LiveStat>
            <LiveStat>
              <LiveDot />
              <span>{liveStats.transactions.toLocaleString()} Transactions Today</span>
            </LiveStat>
            <LiveStat>
              <LiveDot />
              <span>{liveStats.matches.toLocaleString()} New Matches</span>
            </LiveStat>
          </LiveStatsBar>

          <HeroActions>
            <PrimaryButton to="/register">
              <Building size={20} />
              Start Trading
              <ArrowRight size={20} />
            </PrimaryButton>
            <SecondaryButton to="/login">
              <Users size={20} />
              Enterprise Demo
            </SecondaryButton>
          </HeroActions>
          <StatsSection>
            {stats.map((stat, index) => (
              <StatItem key={index} delay={stat.delay}>
                <StatNumber>{stat.number}</StatNumber>
                <StatLabel>{stat.label}</StatLabel>
              </StatItem>
            ))}
          </StatsSection>
        </HeroContent>
      </HeroSection>

      {/* Trusted By Section */}
      <TrustedBySection>
        <Container>
          <TrustedByTitle>Trusted by Industry Leaders</TrustedByTitle>
          <TrustedByLogos>
            <LogoItem>Enterprise Corp</LogoItem>
            <LogoItem>Global Trade</LogoItem>
            <LogoItem>Supply Chain Pro</LogoItem>
            <LogoItem>Business Network</LogoItem>
            <LogoItem>Market Leaders</LogoItem>
          </TrustedByLogos>
        </Container>
      </TrustedBySection>

      {/* Benefits Section */}
      <BenefitsSection>
        <Container>
          <SectionTitle>Drive Business Growth</SectionTitle>
          <SectionSubtitle>
            Powerful tools and insights to help your business thrive in today's competitive landscape
          </SectionSubtitle>
          <BenefitsGrid>
            {benefits.map((benefit, index) => (
              <BenefitCard key={index}>
                <BenefitIcon>{benefit.icon}</BenefitIcon>
                <BenefitTitle>{benefit.title}</BenefitTitle>
                <BenefitDescription>{benefit.description}</BenefitDescription>
              </BenefitCard>
            ))}
          </BenefitsGrid>
        </Container>
      </BenefitsSection>

      {/* Features Section */}
      <FeaturesSection>
        <Container>
          <SectionTitle>Enterprise Features</SectionTitle>
          <SectionSubtitle>
            Built with security, scalability, and performance in mind for modern B2B commerce
          </SectionSubtitle>
          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard key={index}>
                <FeatureIcon>{feature.icon}</FeatureIcon>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDescription>{feature.description}</FeatureDescription>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </Container>
      </FeaturesSection>

      {/* Testimonials Section */}
      <TestimonialSection>
        <Container>
          <SectionTitle style={{ color: 'white' }}>Enterprise Success Stories</SectionTitle>
          <SectionSubtitle style={{ color: '#cbd5e1' }}>
            See how industry leaders are transforming their B2B operations
          </SectionSubtitle>
          <TestimonialGrid>
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index}>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <TestimonialText>"{testimonial.text}"</TestimonialText>
                <TestimonialAuthor>
                  <AuthorAvatar>
                    {testimonial.initial}
                  </AuthorAvatar>
                  <AuthorInfo>
                    <AuthorName>{testimonial.author}</AuthorName>
                    <AuthorCompany>{testimonial.company}</AuthorCompany>
                  </AuthorInfo>
                </TestimonialAuthor>
              </TestimonialCard>
            ))}
          </TestimonialGrid>
        </Container>
      </TestimonialSection>

      {/* CTA Section */}
      <CTASection>
        <CTAContent>
          <CTATitle>Ready to Transform Your B2B Operations?</CTATitle>
          <CTADescription>
            Join thousands of enterprises already using Qwipo to streamline procurement, 
            discover new partners, and drive sustainable growth.
          </CTADescription>
          <HeroActions>
            <PrimaryButton to="/register" style={{ background: '#2563eb', color: 'white' }}>
              <Sparkles size={20} />
              Start Free Trial
              <ArrowUpRight size={20} />
            </PrimaryButton>
            <SecondaryButton to="/login">
              <Target size={20} />
              Contact Sales
            </SecondaryButton>
          </HeroActions>
          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CheckCircle size={18} color="#86efac" />
              <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>No setup fees</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CheckCircle size={18} color="#86efac" />
              <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>Enterprise security</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CheckCircle size={18} color="#86efac" />
              <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>Dedicated support</span>
            </div>
          </div>
        </CTAContent>
      </CTASection>
    </LandingContainer>
  );
};

export default CustomerLanding;
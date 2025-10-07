import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Award, 
  Globe, 
  Users, 
  TrendingUp, 
  Shield, 
  Heart, 
  Zap,
  Rocket,
  BarChart3,
  Search,
  ShoppingBag,
  Lightbulb,
  Star,
  Clock,
  Play,
  Pause,
  MapPin,
  Building,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import styled, { keyframes } from 'styled-components';

// Animations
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

const glow = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px rgba(102, 126, 234, 0.4);
  }
  50% {
    box-shadow: 0 0 40px rgba(102, 126, 234, 0.8);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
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

// Main Container
const AboutContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  overflow-x: hidden;
`;

// Hero Section
const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #667eea 100%);
  background-size: 400% 400%;
  animation: ${gradientShift} 15s ease infinite;
  padding: 6rem 0 4rem;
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
      radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(102, 126, 234, 0.3) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
  text-align: center;
  animation: ${fadeInUp} 1s ease-out;
`;

const HeroTitle = styled.h1`
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
  color: white;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  background: linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 3rem;
  }

  @media (max-width: 640px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.375rem;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 3rem;
  line-height: 1.6;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  font-weight: 500;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

// Real-time Stats Bar
const LiveStatsBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 3rem;
  padding: 1.5rem 2rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  margin: 2rem auto;
  max-width: 1000px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const LiveStat = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  color: white;
`;

const LiveDot = styled.div`
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  animation: ${pulse} 2s ease-in-out infinite;
`;

// Section Components
const Section = styled.section`
  padding: 6rem 0;
  background: white;
  position: relative;
`;

const SectionAlt = styled.section`
  padding: 6rem 0;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  position: relative;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 3.5rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1.5rem;
  color: #1e293b;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -12px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    border-radius: 2px;
  }

  @media (max-width: 768px) {
    font-size: 2.75rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.375rem;
  text-align: center;
  color: #64748b;
  max-width: 800px;
  margin: 0 auto 4rem;
  line-height: 1.6;
  font-weight: 500;
`;

// Vision & Mission Section
const VisionMissionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 5rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

const VisionCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 3.5rem;
  border-radius: 24px;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
  animation: ${float} 6s ease-in-out infinite;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), transparent);
    pointer-events: none;
  }
`;

const MissionCard = styled.div`
  background: white;
  padding: 3.5rem;
  border-radius: 24px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
  transition: all 0.4s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, #667eea, #764ba2);
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.15);
  }
`;

const CardIcon = styled.div`
  width: 90px;
  height: 90px;
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 2rem;
  font-size: 2.5rem;
  box-shadow: 0 8px 25px rgba(255, 107, 107, 0.4);
  animation: ${pulse} 3s ease-in-out infinite;
`;

const CardTitle = styled.h3`
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  color: inherit;
  position: relative;
  z-index: 1;
`;

const CardDescription = styled.p`
  font-size: 1.25rem;
  line-height: 1.7;
  color: inherit;
  opacity: 0.95;
  position: relative;
  z-index: 1;
  font-weight: 500;
`;

// Values Grid
const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  margin-top: 4rem;
`;

const ValueCard = styled.div`
  background: white;
  padding: 3rem 2.5rem;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  text-align: center;
  transition: all 0.4s ease;
  animation: ${fadeInUp} 0.6s ease-out;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);

    &::before {
      transform: scaleX(1);
    }
  }
`;

const ValueIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin: 0 auto 2rem;
  font-size: 2rem;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);

  ${ValueCard}:hover & {
    transform: scale(1.1) rotate(5deg);
    background: linear-gradient(135deg, #ff6b6b, #ee5a24);
  }
`;

const ValueTitle = styled.h4`
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 1.25rem;
  color: #1e293b;
`;

const ValueDescription = styled.p`
  color: #64748b;
  line-height: 1.7;
  font-size: 1.1rem;
  font-weight: 500;
`;

// Stats Section
const StatsSection = styled.section`
  padding: 6rem 0;
  background: linear-gradient(135deg, #1e293b 0%, #334155 50%, #1e293b 100%);
  background-size: 400% 400%;
  animation: ${gradientShift} 15s ease infinite;
  color: white;
  position: relative;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 3rem;
  text-align: center;
`;

const StatItem = styled.div`
  padding: 2rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  transition: all 0.3s ease;
  animation: ${float} 6s ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-5px);
  }

  h3 {
    font-size: 3.5rem;
    font-weight: 800;
    color: #ff6b6b;
    margin-bottom: 0.75rem;
    text-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  p {
    font-size: 1.25rem;
    color: rgba(255, 255, 255, 0.95);
    font-weight: 600;
  }
`;

// Image Gallery
const ImageGallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 4rem 0;
`;

const GalleryImage = styled.div`
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  transition: all 0.4s ease;
  position: relative;
  cursor: pointer;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 1;
  }

  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);

    &::before {
      opacity: 1;
    }

    img {
      transform: scale(1.1);
    }
  }

  img {
    width: 100%;
    height: 280px;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
  }
`;

// Team Section
const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
  margin-top: 4rem;
`;

const TeamMember = styled.div`
  background: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  text-align: center;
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
    background: linear-gradient(135deg, #667eea, #764ba2);
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);

    &::before {
      transform: scaleX(1);
    }
  }
`;

const TeamAvatar = styled.div`
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  margin: 0 auto 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2.5rem;
  font-weight: 800;
  box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;

  ${TeamMember}:hover & {
    transform: scale(1.1);
    background: linear-gradient(135deg, #ff6b6b, #ee5a24);
  }
`;

const TeamName = styled.h4`
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 0.75rem;
  color: #1e293b;
`;

const TeamRole = styled.p`
  color: #667eea;
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

const TeamBio = styled.p`
  color: #64748b;
  line-height: 1.7;
  font-size: 1.05rem;
  font-weight: 500;
`;

// CTA Section
const CTASection = styled.section`
  padding: 8rem 0;
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 50%, #ff6b6b 100%);
  background-size: 400% 400%;
  animation: ${gradientShift} 15s ease infinite;
  text-align: center;
  color: white;
  position: relative;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 3rem;
  background: white;
  color: #ee5a24;
  border: none;
  border-radius: 16px;
  font-weight: 800;
  font-size: 1.25rem;
  text-decoration: none;
  transition: all 0.4s ease;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
  animation: ${glow} 3s ease-in-out infinite;

  &:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.4);
  }
`;

const About = () => {
  const [liveStats, setLiveStats] = useState({
    activeDeals: 1247,
    connections: 2843,
    growth: 156
  });

  const values = [
    {
      icon: <Zap size={36} />,
      title: 'AI-Powered Intelligence',
      description: 'Advanced machine learning algorithms that provide personalized recommendations, smart search, and predictive analytics.'
    },
    {
      icon: <Shield size={36} />,
      title: 'Enterprise Security',
      description: 'Bank-level security with 99.9% uptime guarantee ensures your business operations are always protected.'
    },
    {
      icon: <TrendingUp size={36} />,
      title: 'Business Growth',
      description: 'Tools and insights designed to help retailers and distributors scale their operations efficiently.'
    },
    {
      icon: <Users size={36} />,
      title: 'Community First',
      description: 'Building a thriving ecosystem where businesses connect, collaborate, and grow together.'
    },
    {
      icon: <Globe size={36} />,
      title: 'Global Reach',
      description: 'Connect with distributors and retailers worldwide, expanding your market reach exponentially.'
    },
    {
      icon: <Lightbulb size={36} />,
      title: 'Innovation Driven',
      description: 'Constantly evolving our platform with cutting-edge features to stay ahead of market trends.'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Active Retailers', delay: '0s' },
    { number: '50,000+', label: 'Products Listed', delay: '1.5s' },
    { number: '99.9%', label: 'Platform Uptime', delay: '3s' },
    { number: '24/7', label: 'Customer Support', delay: '4.5s' }
  ];

  const teamMembers = [
    {
      initials: 'AR',
      name: 'Alex Rodriguez',
      role: 'CEO & Founder',
      bio: 'Visionary leader with 15+ years in e-commerce and AI technology. Passionate about revolutionizing B2B commerce.'
    },
    {
      initials: 'SM',
      name: 'Sarah Mitchell',
      role: 'Chief Technology Officer',
      bio: 'AI and machine learning expert with a PhD in Computer Science. Leads our technical innovation and platform development.'
    },
    {
      initials: 'DJ',
      name: 'David Johnson',
      role: 'Head of Product',
      bio: 'Product strategist with deep experience in marketplace platforms. Focuses on user experience and business growth.'
    },
    {
      initials: 'LC',
      name: 'Lisa Chen',
      role: 'Head of Operations',
      bio: 'Operations expert ensuring smooth platform performance and customer satisfaction across all touchpoints.'
    }
  ];

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
      alt: 'Business Collaboration'
    },
    {
      url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
      alt: 'Team Innovation'
    },
    {
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
      alt: 'Business Growth'
    },
    {
      url: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
      alt: 'Technology Innovation'
    }
  ];

  // Simulate live stats updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        activeDeals: prev.activeDeals + Math.floor(Math.random() * 5),
        connections: prev.connections + Math.floor(Math.random() * 8),
        growth: prev.growth + Math.floor(Math.random() * 2)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AboutContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>About Qwipo Marketplace</HeroTitle>
          <HeroSubtitle>
            We're revolutionizing B2B commerce with AI-powered intelligence, connecting retailers 
            and distributors in the most efficient marketplace ever created.
          </HeroSubtitle>

          <LiveStatsBar>
            <LiveStat>
              <LiveDot />
              <span>{liveStats.activeDeals.toLocaleString()} Active Deals</span>
            </LiveStat>
            <LiveStat>
              <LiveDot />
              <span>{liveStats.connections.toLocaleString()} Business Connections</span>
            </LiveStat>
            <LiveStat>
              <LiveDot />
              <span>{liveStats.growth}% Growth This Month</span>
            </LiveStat>
          </LiveStatsBar>
        </HeroContent>
      </HeroSection>

      {/* Vision & Mission Section */}
      <Section>
        <Container>
          <SectionTitle>Our Vision & Mission</SectionTitle>
          <SectionSubtitle>
            Driving the future of B2B commerce through innovation, intelligence, and integrity
          </SectionSubtitle>
          
          <VisionMissionGrid>
            <VisionCard>
              <CardIcon>
                <Target size={36} />
              </CardIcon>
              <CardTitle>Our Vision</CardTitle>
              <CardDescription>
                To create a world where every retailer and distributor can connect seamlessly, 
                powered by AI that understands their unique needs and drives unprecedented growth 
                in the digital economy.
              </CardDescription>
            </VisionCard>

            <MissionCard>
              <CardIcon>
                <Rocket size={36} />
              </CardIcon>
              <CardTitle>Our Mission</CardTitle>
              <CardDescription>
                To build the most intelligent B2B marketplace that empowers businesses with 
                AI-driven insights, seamless connections, and tools that transform how they 
                discover, connect, and grow together.
              </CardDescription>
            </MissionCard>
          </VisionMissionGrid>

          <ImageGallery>
            {galleryImages.map((image, index) => (
              <GalleryImage key={index}>
                <img
                  src={image.url}
                  alt={image.alt}
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(image.alt)}`;
                  }}
                />
              </GalleryImage>
            ))}
          </ImageGallery>
        </Container>
      </Section>

      {/* Stats Section */}
      <StatsSection>
        <Container>
          <SectionTitle style={{ color: 'white' }}>Our Impact</SectionTitle>
          <SectionSubtitle style={{ color: 'rgba(255, 255, 255, 0.95)' }}>
            Transforming B2B commerce with measurable results
          </SectionSubtitle>
          <StatsGrid>
            {stats.map((stat, index) => (
              <StatItem key={index} delay={stat.delay}>
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </StatItem>
            ))}
          </StatsGrid>
        </Container>
      </StatsSection>

      {/* Values Section */}
      <SectionAlt>
        <Container>
          <SectionTitle>Our Core Values</SectionTitle>
          <SectionSubtitle>
            The principles that guide our platform and shape our community
          </SectionSubtitle>

          <ValuesGrid>
            {values.map((value, index) => (
              <ValueCard key={index}>
                <ValueIcon>{value.icon}</ValueIcon>
                <ValueTitle>{value.title}</ValueTitle>
                <ValueDescription>{value.description}</ValueDescription>
              </ValueCard>
            ))}
          </ValuesGrid>
        </Container>
      </SectionAlt>

      {/* Team Section */}
      <Section>
        <Container>
          <SectionTitle>Meet Our Team</SectionTitle>
          <SectionSubtitle>
            The passionate innovators driving Qwipo Marketplace forward
          </SectionSubtitle>
          
          <TeamGrid>
            {teamMembers.map((member, index) => (
              <TeamMember key={index}>
                <TeamAvatar>{member.initials}</TeamAvatar>
                <TeamName>{member.name}</TeamName>
                <TeamRole>{member.role}</TeamRole>
                <TeamBio>{member.bio}</TeamBio>
              </TeamMember>
            ))}
          </TeamGrid>
        </Container>
      </Section>

      {/* CTA Section */}
      <CTASection>
        <Container>
          <SectionTitle style={{ color: 'white' }}>Join Our Growing Community</SectionTitle>
          <SectionSubtitle style={{ color: 'rgba(255, 255, 255, 0.95)' }}>
            Ready to transform your B2B operations? Join thousands of businesses already thriving on Qwipo Marketplace.
          </SectionSubtitle>
          <CTAButton to="/register">
            <Sparkles size={24} />
            Start Your Journey
            <ArrowRight size={24} />
          </CTAButton>
        </Container>
      </CTASection>
    </AboutContainer>
  );
};

export default About;
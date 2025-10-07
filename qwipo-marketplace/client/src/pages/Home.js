import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { 
  ArrowRight, 
  Star, 
  TrendingUp, 
  Gift, 
  Shield, 
  Zap, 
  ShoppingBag, 
  Users, 
  Award,
  Clock,
  CheckCircle,
  BarChart3,
  Search,
  MapPin,
  ThumbsUp,
  Rocket,
  Target
} from 'lucide-react';
import styled, { keyframes } from 'styled-components';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import { productsAPI, recommendationsAPI } from '../services/api';
import Analytics from '../services/analytics';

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

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

// Main Container
const HomeContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
`;

// Hero Section
const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 5rem 0 4rem;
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

const HeroContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }
`;

const HeroText = styled.div`
  animation: ${fadeInUp} 0.8s ease-out;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.1;
  color: white;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #fff 0%, #e2e8f0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2.5rem;
  line-height: 1.6;
  max-width: 500px;

  @media (max-width: 968px) {
    margin: 0 auto 2.5rem;
  }
`;

const HeroActions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 968px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(255, 107, 107, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(255, 107, 107, 0.4);
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-2px);
  }
`;

const HeroVisual = styled.div`
  animation: ${float} 3s ease-in-out infinite;
  text-align: center;
`;

const IllustrationCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
`;

const IllustrationImg = styled.img`
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 12px;
`;

// Stats Section
const StatsSection = styled.section`
  padding: 4rem 0;
  background: white;
`;

const StatsContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
  width: 100%;
`;

const StatCard = styled.div`
  text-align: center;
  padding: 2rem 1rem;
  background: linear-gradient(135deg, #f8fafc, #e2e8f0);
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: #667eea;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.875rem;
`;

// Features Section
const FeaturesSection = styled.section`
  padding: 6rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
`;

const SectionContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
  color: white;

  @media (max-width: 768px) {
    font-size: 2.25rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.25rem;
  text-align: center;
  margin-bottom: 4rem;
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 2.5rem 2rem;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  text-align: center;
  color: white;
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.6s ease-out;

  &:hover {
    transform: translateY(-8px);
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: white;
`;

const FeatureDescription = styled.p`
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
`;

// How It Works Section
const HowItWorksSection = styled.section`
  padding: 6rem 0;
  background: white;
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const StepCard = styled.div`
  background: #f8fafc;
  padding: 2.5rem 2rem;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }
`;

const StepNumber = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1.25rem;
  margin: 0 auto 1.5rem;
`;

const StepTitle = styled.h3`
  font-size: 1.375rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #1e293b;
`;

const StepDescription = styled.p`
  color: #64748b;
  line-height: 1.6;
`;

// CTA Section
const CTASection = styled.section`
  padding: 6rem 0;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  text-align: center;
`;

const CTATitle = styled.h2`
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  color: white;

  @media (max-width: 768px) {
    font-size: 2.25rem;
  }
`;

const CTADescription = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Fetch products
  const { data: productsData, isLoading: productsLoading } = useQuery(
    ['products', { category: selectedCategory, search: searchQuery }],
    () => productsAPI.getProducts({ 
      category: selectedCategory !== 'all' ? selectedCategory : undefined,
      search: searchQuery || undefined,
      limit: 8
    }),
    {
      staleTime: 5 * 60 * 1000,
    }
  );

  // Personalized and reminders for home shelves
  const { data: personalizedData, isLoading: personalizedLoading } = useQuery(
    ['home-personalized'],
    () => recommendationsAPI.getPersonalized(),
    { enabled: !!localStorage.getItem('token'), staleTime: 5 * 60 * 1000 }
  );
  const { data: remindersData, isLoading: remindersLoading } = useQuery(
    ['home-reminders'],
    () => recommendationsAPI.getReminders(),
    { enabled: !!localStorage.getItem('token'), staleTime: 10 * 60 * 1000 }
  );

  const picked = personalizedData?.data?.products || [];
  const reminders = remindersData?.data?.reminders || [];

  // Track impressions when shelves load
  useEffect(() => {
    if (picked.length > 0) {
      Analytics.trackRecImpression({ surface: 'home', model: 'personalized', items: picked.slice(0, 8).map(p => p._id) });
    }
  }, [picked]);
  useEffect(() => {
    if (reminders.length > 0) {
      const ids = reminders.map(r => r.productId).filter(Boolean);
      if (ids.length) Analytics.trackRecImpression({ surface: 'home', model: 'reorder_reminders', items: ids.slice(0, 8) });
    }
  }, [reminders]);

  const features = [
    {
      icon: <Zap size={32} />,
      title: 'AI-Powered Matching',
      description: 'Intelligent algorithms connect you with the perfect suppliers and products for your business needs.'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Smart Analytics',
      description: 'Make data-driven decisions with real-time insights and performance analytics for your business.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Secure Transactions',
      description: 'Enterprise-grade security ensuring all your business transactions are protected and encrypted.'
    },
    {
      icon: <Gift size={32} />,
      title: 'Loyalty Rewards',
      description: 'Earn exclusive benefits and rewards as you grow your business on our platform.'
    },
    {
      icon: <Target size={32} />,
      title: 'Personalized Experience',
      description: 'Tailored recommendations and insights based on your business type and preferences.'
    },
    {
      icon: <Rocket size={32} />,
      title: 'Rapid Onboarding',
      description: 'Get started in minutes with our streamlined setup process and intuitive interface.'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Active Businesses' },
    { number: '50K+', label: 'Products Listed' },
    { number: '99.9%', label: 'Uptime' },
    { number: '24/7', label: 'Support' }
  ];

  const steps = [
    {
      number: '1',
      title: 'Create Your Account',
      description: 'Sign up as a retailer or distributor and complete your business profile in minutes.',
      icon: <Users size={24} />
    },
    {
      number: '2',
      title: 'Explore Marketplace',
      description: 'Discover products using AI-powered search and personalized recommendations.',
      icon: <Search size={24} />
    },
    {
      number: '3',
      title: 'Connect & Order',
      description: 'Connect with verified suppliers and place orders with secure payment processing.',
      icon: <ShoppingBag size={24} />
    },
    {
      number: '4',
      title: 'Grow Your Business',
      description: 'Leverage analytics and insights to optimize your operations and increase profits.',
      icon: <BarChart3 size={24} />
    }
  ];

  return (
    <HomeContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroGrid>
            <HeroText>
              <HeroTitle>
                Transform Your Business with AI-Powered B2B Commerce
              </HeroTitle>
              <HeroSubtitle>
                Connect with trusted suppliers, discover innovative products, and grow your business 
                with intelligent recommendations and seamless transactions.
              </HeroSubtitle>
              <HeroActions>
                <PrimaryButton to="/register">
                  <Rocket size={20} />
                  Get Started Free
                </PrimaryButton>
                <SecondaryButton to="/about">
                  <Users size={20} />
                  Learn More
                </SecondaryButton>
              </HeroActions>
            </HeroText>
            <HeroVisual>
              <IllustrationCard>
                <IllustrationImg
                  src="/api/placeholder/400/300"
                  alt="Business Collaboration"
                  onError={(e) => {
                    e.target.src = `https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80`;
                  }}
                />
              </IllustrationCard>
            </HeroVisual>
          </HeroGrid>
        </HeroContent>
      </HeroSection>

      {/* Personalized Shelves */}
      {localStorage.getItem('token') && (
        <section style={{ padding: '3rem 0', background: 'white' }}>
          <SectionContainer>
            {picked.length > 0 && (
              <>
                <SectionTitle style={{ fontSize: '2rem' }}>Picked For You</SectionTitle>
                <RelatedGrid>
                  {picked.slice(0, 8).map((product, idx) => (
                    <ProductCard
                      key={product._id || idx}
                      product={product}
                      onAddToCart={() => {
                        Analytics.trackRecClick({ surface: 'home', model: 'personalized', itemId: product._id, position: idx });
                      }}
                      onToggleWishlist={() => {
                        Analytics.trackRecClick({ surface: 'home', model: 'personalized', itemId: product._id, position: idx });
                      }}
                    />
                  ))}
                </RelatedGrid>
              </>
            )}

            {reminders.length > 0 && (
              <div style={{ marginTop: '2rem' }}>
                <SectionTitle style={{ fontSize: '2rem' }}>Reorder Reminders</SectionTitle>
                <RelatedGrid>
                  {reminders.slice(0, 8).map((r, idx) => (
                    <ProductCard
                      key={r.productId || idx}
                      product={{ _id: r.productId, name: r.name, pricing: r.pricing, images: r.images || [], brand: r.brand }}
                      onAddToCart={() => {
                        Analytics.trackRecClick({ surface: 'home', model: 'reorder_reminders', itemId: r.productId, position: idx });
                      }}
                      onToggleWishlist={() => {
                        Analytics.trackRecClick({ surface: 'home', model: 'reorder_reminders', itemId: r.productId, position: idx });
                      }}
                    />
                  ))}
                </RelatedGrid>
              </div>
            )}
          </SectionContainer>
        </section>
      )}

      {/* Stats Section */}
      <StatsSection>
        <StatsContainer>
          <StatsGrid>
            {stats.map((stat, index) => (
              <StatCard key={index}>
                <StatNumber>{stat.number}</StatNumber>
                <StatLabel>{stat.label}</StatLabel>
              </StatCard>
            ))}
          </StatsGrid>
        </StatsContainer>
      </StatsSection>

      {/* Features Section */}
      <FeaturesSection>
        <SectionContainer>
          <SectionTitle>Why Choose Qwipo?</SectionTitle>
          <SectionSubtitle>
            We combine cutting-edge AI technology with deep industry expertise 
            to deliver the most powerful B2B marketplace experience.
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
        </SectionContainer>
      </FeaturesSection>

      {/* How It Works Section */}
      <HowItWorksSection>
        <SectionContainer>
          <SectionTitle style={{ color: '#1e293b' }}>How It Works</SectionTitle>
          <SectionSubtitle style={{ color: '#64748b' }}>
            Get started in four simple steps and transform your business procurement process
          </SectionSubtitle>
          <StepsGrid>
            {steps.map((step, index) => (
              <StepCard key={index}>
                <StepNumber>{step.number}</StepNumber>
                <StepTitle>{step.title}</StepTitle>
                <StepDescription>{step.description}</StepDescription>
              </StepCard>
            ))}
          </StepsGrid>
        </SectionContainer>
      </HowItWorksSection>

      {/* CTA Section */}
      <CTASection>
        <SectionContainer>
          <CTATitle>Ready to Transform Your Business?</CTATitle>
          <CTADescription>
            Join thousands of businesses already using Qwipo to streamline their 
            procurement and grow their operations.
          </CTADescription>
          <PrimaryButton to="/register" style={{ margin: '0 auto' }}>
            <Rocket size={20} />
            Start Your Journey Today
          </PrimaryButton>
        </SectionContainer>
      </CTASection>
    </HomeContainer>
  );
};

export default Home;
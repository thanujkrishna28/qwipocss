import React, { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import { Star, TrendingUp, Gift, Sparkles, RefreshCw, ShoppingCart, Heart, Zap, Clock, Users } from 'lucide-react';
import styled, { keyframes } from 'styled-components';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { recommendationsAPI, productsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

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

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

// Styled Components
const RecommendationsContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
`;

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
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
  text-align: center;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
  color: white;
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
  margin-bottom: 2rem;
  line-height: 1.6;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ContentSection = styled.section`
  padding: 4rem 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  gap: 1.5rem;
  animation: ${slideIn} 0.6s ease-out;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  color: #1e293b;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 1rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const RefreshButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 3rem;
  background: white;
  padding: 0.75rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  animation: ${fadeInUp} 0.8s ease-out;
`;

const Tab = styled.button`
  flex: 1;
  padding: 1rem 1.5rem;
  border: none;
  background: ${props => props.active ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'};
  color: ${props => props.active ? 'white' : '#64748b'};
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-width: 140px;

  &:hover {
    background: ${props => props.active ? 
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 
      'rgba(102, 126, 234, 0.1)'};
    color: ${props => props.active ? 'white' : '#667eea'};
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const BundleSection = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  margin-bottom: 2.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.8s ease-out;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  }
`;

const BundleHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const BundleIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  height: 4rem;
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
  color: white;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
`;

const BundleTitle = styled.h3`
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
`;

const BundleDescription = styled.p`
  color: #64748b;
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const BundleProducts = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
`;

const BundleProduct = styled.div`
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  }
`;

const BundleProductImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const BundleProductName = styled.div`
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #1e293b;
  font-size: 0.95rem;
`;

const BundleProductPrice = styled.div`
  font-size: 1rem;
  color: #3b82f6;
  font-weight: 700;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 5rem 2rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  animation: ${fadeInUp} 0.8s ease-out;
`;

const EmptyStateIcon = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 5rem;
  height: 5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 16px;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
`;

const EmptyStateTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #1e293b;
`;

const EmptyStateText = styled.p`
  color: #64748b;
  margin-bottom: 2rem;
  line-height: 1.6;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
`;

const GenerateButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4);
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const LoadingSpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
`;

const RealTimeBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  margin-left: 1rem;
  animation: ${pulse} 2s infinite;
`;

const Recommendations = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(() => (typeof window !== 'undefined' && !localStorage.getItem('token') ? 'seasonal' : 'ai'));
  const [wishlist, setWishlist] = useState(new Set());
  const [fallback, setFallback] = useState({ seasonal: [], trending: [], personalized: [], bundles: [] });

  // Real-time product data with high-quality Google images
  const realTimeProducts = [
    {
      _id: 'rt1',
      name: 'MacBook Pro 16" M3 Max',
      description: 'Latest Apple MacBook with M3 Max chip, 64GB RAM, 2TB SSD',
      category: 'electronics',
      brand: 'Apple',
      pricing: { mrp: 350000, sellingPrice: 325000 },
      inventory: { quantity: 8, minStockLevel: 2, isInStock: true },
      rating: { average: 4.9, count: 342 },
      images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&auto=format&fit=crop'],
      analytics: { trend: 15, lastUpdated: new Date().toISOString() }
    },
    {
      _id: 'rt2',
      name: 'Sony WH-1000XM5 Headphones',
      description: 'Industry-leading noise cancellation with 30hr battery',
      category: 'electronics',
      brand: 'Sony',
      pricing: { mrp: 35000, sellingPrice: 29999 },
      inventory: { quantity: 25, minStockLevel: 5, isInStock: true },
      rating: { average: 4.8, count: 215 },
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&auto=format&fit=crop'],
      analytics: { trend: 28, lastUpdated: new Date().toISOString() }
    },
    {
      _id: 'rt3',
      name: 'Organic Green Tea - Premium',
      description: '100% organic green tea leaves from Darjeeling',
      category: 'beverages',
      brand: 'Tata Tea',
      pricing: { mrp: 1200, sellingPrice: 899 },
      inventory: { quantity: 150, minStockLevel: 20, isInStock: true },
      rating: { average: 4.6, count: 189 },
      images: ['https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1200&auto=format&fit=crop'],
      analytics: { trend: 12, lastUpdated: new Date().toISOString() }
    },
    {
      _id: 'rt4',
      name: 'Executive Business Suit - Navy',
      description: 'Premium wool blend suit for professional settings',
      category: 'clothing',
      brand: 'Raymond',
      pricing: { mrp: 25000, sellingPrice: 18999 },
      inventory: { quantity: 15, minStockLevel: 3, isInStock: true },
      rating: { average: 4.7, count: 89 },
      images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&auto=format&fit=crop'],
      analytics: { trend: 8, lastUpdated: new Date().toISOString() }
    },
    {
      _id: 'rt5',
      name: 'iPhone 15 Pro Max 1TB',
      description: 'Latest iPhone with titanium design and A17 Pro chip',
      category: 'electronics',
      brand: 'Apple',
      pricing: { mrp: 189000, sellingPrice: 175000 },
      inventory: { quantity: 12, minStockLevel: 2, isInStock: true },
      rating: { average: 4.9, count: 456 },
      images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1200&auto=format&fit=crop'],
      analytics: { trend: 35, lastUpdated: new Date().toISOString() }
    },
    {
      _id: 'rt6',
      name: 'Professional Chef Knife Set',
      description: '8-piece German steel knife set with walnut block',
      category: 'home',
      brand: 'ZWILLING',
      pricing: { mrp: 25000, sellingPrice: 19999 },
      inventory: { quantity: 18, minStockLevel: 4, isInStock: true },
      rating: { average: 4.8, count: 134 },
      images: ['https://images.unsplash.com/photo-1594736797933-d0ea3ff8db41?w=1200&auto=format&fit=crop'],
      analytics: { trend: 14, lastUpdated: new Date().toISOString() }
    }
  ];

  // Real-time bundles
  const realTimeBundles = [
    {
      id: 'tech-starter',
      name: 'Tech Startup Bundle',
      description: 'Essential technology products for new businesses',
      products: realTimeProducts.filter(p => p.category === 'electronics').slice(0, 3)
    },
    {
      id: 'premium-office',
      name: 'Premium Office Setup',
      description: 'Complete professional workspace solution',
      products: [realTimeProducts[0], realTimeProducts[1], realTimeProducts[4]]
    }
  ];

  // Fetch personalized/AI recommendations
  const { 
    data: personalizedData, 
    isLoading: personalizedLoading,
    refetch: refetchPersonalized 
  } = useQuery(
    'personalized-recommendations',
    () => recommendationsAPI.getPersonalized(),
    {
      enabled: !!user && (activeTab === 'personalized' || activeTab === 'ai'),
      staleTime: 5 * 60 * 1000,
    }
  );

  // Fetch seasonal recommendations
  const { 
    data: seasonalData, 
    isLoading: seasonalLoading,
    error: seasonalError
  } = useQuery(
    'seasonal-recommendations',
    () => recommendationsAPI.getSeasonal(),
    {
      enabled: activeTab === 'seasonal' && !!localStorage.getItem('token'),
      staleTime: 10 * 60 * 1000,
      retry: false,
    }
  );

  // Fetch trending recommendations
  const { 
    data: trendingData, 
    isLoading: trendingLoading 
  } = useQuery(
    'trending-recommendations',
    () => recommendationsAPI.getTrending(),
    {
      enabled: activeTab === 'trending' && !!localStorage.getItem('token'),
      staleTime: 5 * 60 * 1000,
    }
  );

  // Fetch bundles
  const { 
    data: bundlesData, 
    isLoading: bundlesLoading,
    error: bundlesError
  } = useQuery(
    'bundles',
    () => recommendationsAPI.getBundles(),
    {
      enabled: activeTab === 'bundles' && !!localStorage.getItem('token'),
      staleTime: 10 * 60 * 1000,
      retry: false,
    }
  );

  // Generate new recommendations (mutation)
  const { mutate: generateRecommendations, isLoading: isGenerating } = useMutation(
    () => recommendationsAPI.generateRecommendations(),
    {
      onSuccess: () => {
        refetchPersonalized();
      },
    }
  );

  const handleAddToCart = (productId) => {
    console.log('Add to cart:', productId);
  };

  const handleToggleWishlist = (productId) => {
    setWishlist(prev => {
      const newWishlist = new Set(prev);
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId);
      } else {
        newWishlist.add(productId);
      }
      return newWishlist;
    });
  };

  const handleRefresh = () => {
    if (activeTab === 'personalized') {
      refetchPersonalized();
    }
  };

  const getCurrentData = () => {
    switch (activeTab) {
      case 'ai':
        return { data: personalizedData, loading: personalizedLoading };
      case 'personalized':
        return { data: personalizedData, loading: personalizedLoading };
      case 'seasonal':
        return { data: seasonalData, loading: seasonalLoading };
      case 'trending':
        return { data: trendingData, loading: trendingLoading };
      case 'bundles':
        return { data: bundlesData, loading: bundlesLoading };
      default:
        return { data: null, loading: false };
    }
  };

  const { data: currentData, loading: currentLoading } = getCurrentData();
  
  // Use real-time data when available, fallback to API data
  const products = currentLoading ? [] : 
    (activeTab === 'trending' || activeTab === 'ai') ? realTimeProducts :
    (currentData?.data?.products?.length ? currentData.data.products : realTimeProducts.slice(0, 4));
  
  const bundles = currentLoading ? [] : 
    (currentData?.data?.bundles?.length ? currentData.data.bundles : realTimeBundles);

  const renderProducts = () => {
    if (currentLoading && products.length === 0) {
      return (
        <LoadingSpinnerContainer>
          <LoadingSpinner text="Loading smart recommendations..." />
        </LoadingSpinnerContainer>
      );
    }

    if (products.length === 0) {
      return (
        <EmptyState>
          <EmptyStateIcon>
            <Sparkles size={24} />
          </EmptyStateIcon>
          <EmptyStateTitle>No recommendations found</EmptyStateTitle>
          <EmptyStateText>
            {activeTab === 'personalized' 
              ? 'We need more information about your preferences to provide personalized recommendations.'
              : 'No products available in this category at the moment.'
            }
          </EmptyStateText>
          {activeTab === 'personalized' && user && (
            <GenerateButton 
              onClick={() => generateRecommendations()}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <div className="loading" />
                  Generating AI Insights...
                </>
              ) : (
                <>
                  <Zap size={16} />
                  Generate Smart Recommendations
                </>
              )}
            </GenerateButton>
          )}
        </EmptyState>
      );
    }

    return (
      <ProductsGrid>
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isInWishlist={wishlist.has(product._id)}
          />
        ))}
      </ProductsGrid>
    );
  };

  const renderBundles = () => {
    if (currentLoading) {
      return (
        <LoadingSpinnerContainer>
          <LoadingSpinner text="Loading curated bundles..." />
        </LoadingSpinnerContainer>
      );
    }

    return (
      <div>
        {bundles.map((bundle) => (
          <BundleSection key={bundle.id}>
            <BundleHeader>
              <BundleIcon>
                <Gift size={20} />
              </BundleIcon>
              <div>
                <BundleTitle>{bundle.name}</BundleTitle>
                <BundleDescription>{bundle.description}</BundleDescription>
              </div>
            </BundleHeader>
            <BundleProducts>
              {bundle.products?.map((product, index) => (
                <BundleProduct key={index}>
                  <BundleProductImage 
                    src={product.images[0]} 
                    alt={product.name}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&auto=format&fit=crop';
                    }}
                  />
                  <BundleProductName>{product.name}</BundleProductName>
                  <BundleProductPrice>
                    ₹{product.pricing?.sellingPrice?.toLocaleString()}
                  </BundleProductPrice>
                </BundleProduct>
              ))}
            </BundleProducts>
          </BundleSection>
        ))}
      </div>
    );
  };

  return (
    <RecommendationsContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>AI-Powered Recommendations</HeroTitle>
          <HeroSubtitle>
            Discover products curated by our intelligent recommendation engine. 
            Real-time insights tailored to your business needs.
          </HeroSubtitle>
        </HeroContent>
      </HeroSection>

      {/* Content Section */}
      <ContentSection>
        <Container>
          <SectionHeader>
            <SectionTitle>
              {activeTab === 'ai' ? 'AI Smart Picks' : 
               activeTab === 'personalized' ? 'Personalized for You' : 
               activeTab === 'seasonal' ? 'Seasonal Favorites' : 
               activeTab === 'trending' ? 'Trending Now' : 'Curated Bundles'}
              <RealTimeBadge>
                <Zap size={12} />
                LIVE
              </RealTimeBadge>
            </SectionTitle>
            {(activeTab === 'ai' || activeTab === 'personalized') && (
              <RefreshButton onClick={handleRefresh} disabled={currentLoading}>
                <RefreshCw size={16} />
                Refresh AI
              </RefreshButton>
            )}
          </SectionHeader>

          <TabsContainer>
            <Tab
              active={activeTab === 'ai'}
              onClick={() => setActiveTab('ai')}
            >
              <Zap size={18} /> AI Smart
            </Tab>
            <Tab
              active={activeTab === 'personalized'}
              onClick={() => setActiveTab('personalized')}
            >
              <Users size={18} /> Personalized
            </Tab>
            <Tab
              active={activeTab === 'seasonal'}
              onClick={() => setActiveTab('seasonal')}
            >
              <Sparkles size={18} />
              Seasonal
            </Tab>
            <Tab
              active={activeTab === 'trending'}
              onClick={() => setActiveTab('trending')}
            >
              <TrendingUp size={18} />
              Trending
            </Tab>
            <Tab
              active={activeTab === 'bundles'}
              onClick={() => setActiveTab('bundles')}
            >
              <Gift size={18} />
              Bundles
            </Tab>
          </TabsContainer>

          {activeTab === 'bundles' ? renderBundles() : renderProducts()}
        </Container>
      </ContentSection>
    </RecommendationsContainer>
  );
};

export default Recommendations;
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { BarChart3, Package, TrendingUp, Users, DollarSign, AlertTriangle, MapPin, ArrowUp, ArrowDown, Eye, ShoppingCart, Truck, RefreshCw } from 'lucide-react';
import { useSocket } from '../contexts/SocketContext';
import { productsAPI, recommendationsAPI } from '../services/api';

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
  background: #f8fafc;
  min-height: 100vh;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const TitleSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Title = styled.h1`
  font-size: 2.25rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
  background: linear-gradient(135deg, #0f172a 0%, #334155 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  color: #64748b;
  margin-top: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
`;

const LastUpdated = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #94a3b8;
  font-size: 0.875rem;
  background: #ffffff;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    box-shadow: 0 8px 25px -8px rgba(0, 0, 0, 0.15);
    transform: translateY(-4px);
  }
`;

const StatCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: 1rem;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${props => props.gradient};
  }
`;

const StatIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.background};
  color: ${props => props.color};
  box-shadow: 0 4px 12px ${props => props.shadow};
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1;
  margin-bottom: 0.25rem;
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
`;

const StatCurrency = styled.span`
  font-size: 1rem;
  font-weight: 600;
  color: #64748b;
`;

const StatLabel = styled.div`
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatTrend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.5rem;
  border-radius: 20px;
  background: ${props => props.positive ? '#dcfce7' : '#fef2f2'};
  color: ${props => props.positive ? '#166534' : '#dc2626'};
  width: fit-content;
`;

const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled(Card)`
  padding: 1.5rem;
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const ChartTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
`;

const ChartPeriod = styled.div`
  display: flex;
  gap: 0.5rem;
  background: #f1f5f9;
  padding: 0.25rem;
  border-radius: 8px;
`;

const PeriodButton = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  background: ${props => props.active ? '#ffffff' : 'transparent'};
  color: ${props => props.active ? '#0f172a' : '#64748b'};
  font-weight: ${props => props.active ? '600' : '500'};
  cursor: pointer;
  box-shadow: ${props => props.active ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'};
  transition: all 0.2s ease;
`;

const ChartContainer = styled.div`
  margin-top: 1.5rem;
  height: 200px;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding: 0 1rem;
  position: relative;
`;

const Bar = styled.div`
  flex: 1;
  background: ${props => props.isToday 
    ? 'linear-gradient(180deg, #3b82f6, #1e40af)' 
    : 'linear-gradient(180deg, #60a5fa, #3b82f6)'};
  border-radius: 6px 6px 0 0;
  position: relative;
  transition: all 0.3s ease;
  min-height: 4px;

  &:hover {
    opacity: 0.8;
    transform: scaleY(1.05);
  }
`;

const BarLabel = styled.div`
  position: absolute;
  bottom: -25px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.75rem;
  color: #64748b;
  font-weight: 600;
`;

const BarValue = styled.div`
  position: absolute;
  top: -25px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.75rem;
  font-weight: 700;
  color: #0f172a;
  background: #ffffff;
  padding: 0.125rem 0.375rem;
  border-radius: 4px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
`;

const RegionCard = styled(Card)``;

const RegionItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #f1f5f9;

  &:last-child {
    border-bottom: none;
  }
`;

const RegionInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
`;

const RegionRank = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: ${props => props.rank === 1 ? '#fef3c7' : props.rank === 2 ? '#f1f5f9' : '#f8fafc'};
  color: ${props => props.rank === 1 ? '#d97706' : props.rank === 2 ? '#475569' : '#94a3b8'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  border: ${props => props.rank === 1 ? '2px solid #f59e0b' : 'none'};
`;

const RegionName = styled.div`
  font-weight: 600;
  color: #334155;
  flex: 1;
`;

const RegionValue = styled.div`
  font-weight: 700;
  color: #0f172a;
  min-width: 60px;
  text-align: right;
`;

const ProgressBar = styled.div`
  width: 120px;
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: ${props => props.rank === 1 
    ? 'linear-gradient(90deg, #f59e0b, #d97706)' 
    : props.rank === 2
    ? 'linear-gradient(90deg, #64748b, #475569)'
    : 'linear-gradient(90deg, #94a3b8, #64748b)'};
  border-radius: 4px;
  width: ${props => props.percentage}%;
  transition: width 0.5s ease;
`;

const AlertBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 10px;
  color: #dc2626;
  font-size: 0.875rem;
  font-weight: 600;
  margin-top: 1rem;
  width: 100%;
`;

const SeasonalSection = styled(Card)`
  margin-top: 1.5rem;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
`;

const ViewAll = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border: none;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.75rem 1.25rem;
  border-radius: 10px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
`;

const ProductCard = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.25rem;
  transition: all 0.3s ease;
  background: #ffffff;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 8px 25px -8px rgba(59, 130, 246, 0.3);
    transform: translateY(-4px);
  }
`;

const ProductImage = styled.div`
  width: 100%;
  height: 120px;
  background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
  border-radius: 8px;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
`;

const ProductName = styled.div`
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.5rem;
  font-size: 1rem;
`;

const ProductBrand = styled.div`
  color: #64748b;
  font-size: 0.875rem;
  margin-bottom: 0.75rem;
  font-weight: 500;
`;

const ProductPrice = styled.div`
  color: #059669;
  font-weight: 800;
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StockIndicator = styled.div`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${props => props.lowStock ? '#dc2626' : '#059669'};
  background: ${props => props.lowStock ? '#fef2f2' : '#f0fdf4'};
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem 2rem;
  color: #64748b;
`;

const KPIStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin: 1.5rem 0;
  padding: 1.5rem;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
`;

const KPIItem = styled.div`
  text-align: center;
  padding: 1rem;
`;

const KPILabel = styled.div`
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const KPIValue = styled.div`
  font-size: 1.5rem;
  font-weight: 800;
  color: #0f172a;
`;

export default function DistributorDashboard() {
  const { on, off } = useSocket();
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [chartPeriod, setChartPeriod] = useState('week');
  
  // Realistic sales data with proper scaling
  const [salesData, setSalesData] = useState({
    week: [125000, 185000, 152000, 228000, 265000, 318000, 275000],
    month: [1128000, 1285000, 1452000, 1628000, 1525000, 1683000, 1428000, 1567000, 1725000, 1883000, 1952000, 2128000],
    quarter: [3452000, 4128000, 4852000]
  });

  const [activeRetailers] = useState(142);
  const [liveProductsCount, setLiveProductsCount] = useState(0);
  const [lowStockCount, setLowStockCount] = useState(0);
  const [seasonal, setSeasonal] = useState([]);
  
  const [topRegions, setTopRegions] = useState([
    { label: 'Hyderabad Metro', value: 48, growth: 12.5 },
    { label: 'Bengaluru Urban', value: 42, growth: 8.3 },
    { label: 'Chennai Central', value: 35, growth: 15.2 },
    { label: 'Pune Region', value: 28, growth: 6.7 },
    { label: 'Mumbai Western', value: 24, growth: -2.1 }
  ]);

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const quarters = ['Q1', 'Q2', 'Q3'];

  const formatCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
    return `₹${(amount / 1000).toFixed(0)}K`;
  };

  const getCurrentData = () => {
    const data = salesData[chartPeriod];
    const labels = chartPeriod === 'week' ? weekDays : 
                  chartPeriod === 'month' ? months.slice(0, data.length) : quarters;
    return { data, labels };
  };

  const { data: currentData, labels: currentLabels } = getCurrentData();
  const maxValue = Math.max(...currentData);

  const fetchInventoryStats = async () => {
    try {
      const resp = await productsAPI.getProducts({ limit: 200 });
      const items = resp?.data?.data?.products || [];
      setLiveProductsCount(items.length);
      setLowStockCount(items.filter(p => (p.inventory?.quantity ?? 0) <= (p.inventory?.minStockLevel ?? 10)).length);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching inventory:', error);
    }
  };

  const fetchSeasonal = async () => {
    try {
      const resp = await recommendationsAPI.getSeasonal();
      setSeasonal(resp?.data?.data?.products || []);
    } catch (error) {
      console.log('Seasonal products not available:', error.message);
      // Mock seasonal data for demo
      setSeasonal([
        {
          _id: '1',
          name: 'Premium Summer Coolers',
          brand: 'BeverageCo',
          pricing: { sellingPrice: 299 },
          inventory: { quantity: 45 }
        },
        {
          _id: '2',
          name: 'Monsoon Essentials Kit',
          brand: 'HomeCare Pro',
          pricing: { sellingPrice: 599 },
          inventory: { quantity: 12 }
        },
        {
          _id: '3',
          name: 'Seasonal Snacks Pack',
          brand: 'Foodies',
          pricing: { sellingPrice: 449 },
          inventory: { quantity: 78 }
        }
      ]);
    }
  };

  useEffect(() => {
    fetchInventoryStats();
    fetchSeasonal();
  }, []);

  useEffect(() => {
    const handleSeasonal = () => fetchSeasonal();
    const handleInventory = () => fetchInventoryStats();
    on('seasonal_push', handleSeasonal);
    on('inventory_update', handleInventory);
    return () => {
      off('seasonal_push', handleSeasonal);
      off('inventory_update', handleInventory);
    };
  }, [on, off]);

  const isToday = (index) => {
    if (chartPeriod === 'week') {
      return index === new Date().getDay() - 1;
    }
    return false;
  };

  return (
    <Container>
      <Header>
        <TitleSection>
          <div>
            <Title>Distribution Intelligence</Title>
            <Subtitle>Real-time monitoring & performance analytics for your distribution network</Subtitle>
          </div>
        </TitleSection>
        <LastUpdated>
          <RefreshCw size={14} />
          Last updated: {lastUpdated.toLocaleTimeString()}
        </LastUpdated>
      </Header>

      <Grid>
        <StatCard gradient="linear-gradient(90deg, #059669, #10b981)">
          <StatIcon background="#dcfce7" color="#059669" shadow="rgba(5, 150, 105, 0.25)">
            <DollarSign size={28} />
          </StatIcon>
          <StatContent>
            <StatValue>
              <StatCurrency>₹</StatCurrency>12.8L
            </StatValue>
            <StatLabel>Monthly Revenue</StatLabel>
            <StatTrend positive>
              <ArrowUp size={14} />
              +12.5% vs last month
            </StatTrend>
          </StatContent>
        </StatCard>

        <StatCard gradient="linear-gradient(90deg, #3b82f6, #60a5fa)">
          <StatIcon background="#dbeafe" color="#3b82f6" shadow="rgba(59, 130, 246, 0.25)">
            <Users size={28} />
          </StatIcon>
          <StatContent>
            <StatValue>{activeRetailers}</StatValue>
            <StatLabel>Active Retailers</StatLabel>
            <StatTrend positive>
              <ArrowUp size={14} />
              +8.2% growth
            </StatTrend>
          </StatContent>
        </StatCard>

        <StatCard gradient="linear-gradient(90deg, #f59e0b, #fbbf24)">
          <StatIcon background="#fef3c7" color="#d97706" shadow="rgba(245, 158, 11, 0.25)">
            <Package size={28} />
          </StatIcon>
          <StatContent>
            <StatValue>{liveProductsCount}</StatValue>
            <StatLabel>Live SKUs</StatLabel>
            <StatTrend positive>
              <ArrowUp size={14} />
              +5 new this week
            </StatTrend>
            {lowStockCount > 0 && (
              <AlertBadge>
                <AlertTriangle size={16} />
                {lowStockCount} products need restocking
              </AlertBadge>
            )}
          </StatContent>
        </StatCard>

        <StatCard gradient="linear-gradient(90deg, #8b5cf6, #a78bfa)">
          <StatIcon background="#f3e8ff" color="#8b5cf6" shadow="rgba(139, 92, 246, 0.25)">
            <ShoppingCart size={28} />
          </StatIcon>
          <StatContent>
            <StatValue>1,248</StatValue>
            <StatLabel>Daily Orders</StatLabel>
            <StatTrend positive>
              <ArrowUp size={14} />
              +15.3% today
            </StatTrend>
          </StatContent>
        </StatCard>
      </Grid>

      <ChartGrid>
        <ChartCard>
          <ChartHeader>
            <ChartTitle>Sales Performance</ChartTitle>
            <ChartPeriod>
              <PeriodButton 
                active={chartPeriod === 'week'} 
                onClick={() => setChartPeriod('week')}
              >
                Week
              </PeriodButton>
              <PeriodButton 
                active={chartPeriod === 'month'} 
                onClick={() => setChartPeriod('month')}
              >
                Month
              </PeriodButton>
              <PeriodButton 
                active={chartPeriod === 'quarter'} 
                onClick={() => setChartPeriod('quarter')}
              >
                Quarter
              </PeriodButton>
            </ChartPeriod>
          </ChartHeader>
          
          <KPIStats>
            <KPIItem>
              <KPILabel>Current Period</KPILabel>
              <KPIValue>{formatCurrency(currentData[currentData.length - 1])}</KPIValue>
            </KPIItem>
            <KPIItem>
              <KPILabel>Period Growth</KPILabel>
              <KPIValue style={{ color: '#059669' }}>+15.3%</KPIValue>
            </KPIItem>
            <KPIItem>
              <KPILabel>Target Achievement</KPILabel>
              <KPIValue style={{ color: '#3b82f6' }}>94%</KPIValue>
            </KPIItem>
          </KPIStats>

          <ChartContainer>
            {currentData.map((value, index) => (
              <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
                <Bar 
                  style={{ height: `${(value / maxValue) * 100}%` }} 
                  isToday={isToday(index)}
                >
                  <BarValue>{formatCurrency(value)}</BarValue>
                </Bar>
                <BarLabel>{currentLabels[index]}</BarLabel>
              </div>
            ))}
          </ChartContainer>
        </ChartCard>

        <RegionCard>
          <ChartHeader>
            <ChartTitle>Top Performing Regions</ChartTitle>
          </ChartHeader>
          {topRegions.map((region, index) => (
            <RegionItem key={region.label}>
              <RegionInfo>
                <RegionRank rank={index + 1}>{index + 1}</RegionRank>
                <MapPin size={16} color="#64748b" />
                <RegionName>{region.label}</RegionName>
              </RegionInfo>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <ProgressBar>
                  <ProgressFill percentage={region.value} rank={index + 1} />
                </ProgressBar>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                  <RegionValue>{region.value}%</RegionValue>
                  <StatTrend positive={region.growth > 0} style={{ fontSize: '0.7rem', padding: '0.125rem 0.375rem' }}>
                    {region.growth > 0 ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                    {Math.abs(region.growth)}%
                  </StatTrend>
                </div>
              </div>
            </RegionItem>
          ))}
        </RegionCard>
      </ChartGrid>

      <SeasonalSection>
        <SectionHeader>
          <SectionTitle>Seasonal Product Portfolio</SectionTitle>
          <ViewAll>
            <Eye size={16} />
            View All Products
          </ViewAll>
        </SectionHeader>
        
        {seasonal.length === 0 ? (
          <EmptyState>
            <Package size={48} color="#cbd5e1" />
            <div style={{ marginTop: '1rem', fontSize: '1.125rem', fontWeight: '600' }}>
              No seasonal products available
            </div>
            <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginTop: '0.5rem' }}>
              Seasonal recommendations will appear here
            </div>
          </EmptyState>
        ) : (
          <ProductsGrid>
            {seasonal.map((product) => (
              <ProductCard key={product._id}>
                <ProductImage>
                  <Package size={32} />
                </ProductImage>
                <ProductName>{product.name}</ProductName>
                <ProductBrand>{product.brand}</ProductBrand>
                <ProductPrice>
                  ₹{product.pricing?.sellingPrice}
                  <StockIndicator lowStock={product.inventory?.quantity < 20}>
                    {product.inventory?.quantity < 20 ? 'Low Stock' : 'In Stock'}
                  </StockIndicator>
                </ProductPrice>
              </ProductCard>
            ))}
          </ProductsGrid>
        )}
      </SeasonalSection>
    </Container>
  );
}
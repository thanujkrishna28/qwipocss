import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { BarChart3, Package, TrendingUp, ShoppingCart, AlertTriangle, MapPin, Users, DollarSign, Eye, Star, Zap, Activity } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { productsAPI, recommendationsAPI } from '../services/api';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title as ChartTitle,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ChartTitle,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
);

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

const glow = keyframes`
  0%, 100% {
    box-shadow: 0 0 5px rgba(59, 130, 246, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.6);
  }
`;

// Styled Components
const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  min-height: 100vh;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  background: white;
  padding: 1.5rem 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
`;

const UserWelcome = styled.div`
  color: #64748b;
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background: #10b981;
    border-radius: 50%;
    animation: ${pulse} 2s infinite;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const Card = styled.div`
  background: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => props.color || '#3b82f6'};
  }
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  }
  
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || '0s'};
  animation-fill-mode: both;
`;

const ChartCard = styled.div`
  background: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  }
  
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || '0s'};
  animation-fill-mode: both;
`;

const StatRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: #1e293b;
  line-height: 1;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 600;
  margin-top: 0.25rem;
`;

const StatIcon = styled.div`
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  background: ${props => props.color || '#3b82f6'};
  box-shadow: 0 4px 12px ${props => `${props.color}40` || 'rgba(59, 130, 246, 0.3)'};
`;

const ChartTitleStyled = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const LocationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
`;

const LocationCard = styled.div`
  background: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  }
`;

const LocationTitle = styled.h4`
  font-size: 1.125rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LocationStats = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f1f5f9;
`;

const LocationStat = styled.div`
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 600;
`;

const LocationValue = styled.div`
  font-size: 1rem;
  font-weight: 700;
  color: #1e293b;
`;

const ProductList = styled.div`
  max-height: 200px;
  overflow-y: auto;
  margin-top: 1rem;
  
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 2px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 2px;
  }
`;

const ProductItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #f8fafc;
  
  &:last-child {
    border-bottom: none;
  }
  
  transition: all 0.2s ease;
  
  &:hover {
    background: #f8fafc;
    margin: 0 -0.5rem;
    padding: 0.75rem 0.5rem;
    border-radius: 8px;
  }
`;

const ProductName = styled.div`
  font-size: 0.875rem;
  color: #1e293b;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ProductSales = styled.div`
  font-size: 0.875rem;
  color: #10b981;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  color: #64748b;
  font-size: 1.125rem;
  font-weight: 600;
  
  &::after {
    content: '';
    width: 20px;
    height: 20px;
    border: 2px solid #64748b;
    border-top: 2px solid transparent;
    border-radius: 50%;
    margin-left: 0.75rem;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const RealTimeBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  margin-left: 1rem;
  animation: ${pulse} 2s infinite;
`;

export default function RetailerDashboard() {
  const { user } = useAuth();
  const { socket } = useSocket();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStockItems: 0,
    activeUsers: 0,
    conversionRate: 0
  });
  const [chartData, setChartData] = useState({
    salesOverTime: null,
    categoryDistribution: null,
    topProducts: null,
    locationData: null,
    locationTrends: null,
    locationProductTrends: null,
    productByCategory: null
  });
  const [loading, setLoading] = useState(true);
  const [realTimeUpdates, setRealTimeUpdates] = useState(0);

  useEffect(() => {
    fetchDashboardData();
    
    if (socket) {
      socket.on('dashboardUpdate', (data) => {
        setStats(prev => ({ ...prev, ...data }));
        setRealTimeUpdates(prev => prev + 1);
      });

      // Simulate real-time updates every 10 seconds
      const interval = setInterval(() => {
        setStats(prev => ({
          ...prev,
          totalOrders: prev.totalOrders + Math.floor(Math.random() * 5),
          totalRevenue: prev.totalRevenue + Math.floor(Math.random() * 1000),
          activeUsers: prev.activeUsers + Math.floor(Math.random() * 3) - 1
        }));
        setRealTimeUpdates(prev => prev + 1);
      }, 10000);

      return () => {
        clearInterval(interval);
        if (socket) {
          socket.off('dashboardUpdate');
        }
      };
    }
  }, [socket]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const productsResp = await productsAPI.getAll();
      const products = productsResp?.data?.data?.products || [];
      
      const [remindersResp, bundlesResp, seasonalResp] = await Promise.all([
        recommendationsAPI.getReminders().catch(() => ({ data: { data: { reminders: [] } } })),
        recommendationsAPI.getBundles().catch(() => ({ data: { data: { bundles: [] } } })),
        recommendationsAPI.getSeasonal().catch(() => ({ data: { data: { products: [] } } }))
      ]);

      const reminders = remindersResp?.data?.data?.reminders || [];
      const bundles = bundlesResp?.data?.data?.bundles || [];
      const seasonal = seasonalResp?.data?.data?.products || [];

      const totalProducts = products.length;
      const lowStockItems = products.filter(p => p.inventory.quantity <= p.inventory.minStockLevel).length;
      const totalRevenue = products.reduce((sum, p) => sum + (p.pricing.sellingPrice * p.inventory.quantity), 0);
      
      const mockStats = {
        totalProducts,
        totalOrders: Math.floor(Math.random() * 1000) + 500,
        totalRevenue: Math.floor(totalRevenue * 0.1),
        lowStockItems,
        activeUsers: Math.floor(Math.random() * 100) + 50,
        conversionRate: Math.floor(Math.random() * 20) + 5
      };

      setStats(mockStats);
      generateChartData(products);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateChartData = (products) => {
    // Enhanced chart data with gradients and effects
    const salesOverTime = {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Sales (₹)',
        data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8
      }]
    };

    const categoryCount = products.reduce((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    }, {});

    const categoryDistribution = {
      labels: Object.keys(categoryCount),
      datasets: [{
        data: Object.values(categoryCount),
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(132, 204, 22, 0.8)',
          'rgba(249, 115, 22, 0.8)'
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)',
          'rgb(139, 92, 246)',
          'rgb(6, 182, 212)',
          'rgb(132, 204, 22)',
          'rgb(249, 115, 22)'
        ],
        borderWidth: 2,
        hoverOffset: 15
      }]
    };

    const topProducts = products
      .sort((a, b) => (b.rating.average * b.rating.count) - (a.rating.average * a.rating.count))
      .slice(0, 5);

    const topProductsData = {
      labels: topProducts.map(p => p.name.substring(0, 20) + '...'),
      datasets: [{
        label: 'Sales Volume',
        data: topProducts.map(p => Math.floor(Math.random() * 100) + 10),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }]
    };

    const locationData = {
      'Mumbai': { sales: 45000, orders: 120, topProducts: ['Rice', 'Oil', 'Spices'] },
      'Delhi': { sales: 38000, orders: 95, topProducts: ['Flour', 'Tea', 'Sugar'] },
      'Bangalore': { sales: 32000, orders: 80, topProducts: ['Milk', 'Bread', 'Coffee'] },
      'Chennai': { sales: 28000, orders: 70, topProducts: ['Dal', 'Salt', 'Chili'] }
    };

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const palette = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
    const cities = Object.keys(locationData);
    
    const locationTrends = {
      labels: months,
      datasets: cities.map((city, idx) => ({
        label: city,
        data: months.map((_, i) => Math.floor(locationData[city].orders * (0.6 + Math.random() * 0.8) * (i + 1) / months.length)),
        borderColor: palette[idx % palette.length],
        backgroundColor: 'transparent',
        borderWidth: 3,
        tension: 0.45,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: palette[idx % palette.length],
        pointBorderColor: '#fff',
        pointBorderWidth: 2
      }))
    };

    const topProductsGlobal = products.slice(0, 4);
    const paletteBars = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
    const locationProductTrends = {
      labels: cities,
      datasets: topProductsGlobal.map((p, idx) => ({
        label: p.name.substring(0, 16) + (p.name.length > 16 ? '…' : ''),
        data: cities.map(city => Math.floor((locationData[city].orders || 50) * (0.2 + Math.random() * 0.6))),
        backgroundColor: paletteBars[idx % paletteBars.length],
        borderColor: paletteBars[idx % paletteBars.length],
        borderWidth: 1,
        borderRadius: 6,
        stack: 'sales'
      }))
    };

    const top5 = products.slice(0, 5);
    const colorByCat = (cat) => ({
      grocery: '#84cc16',
      beverages: '#f97316',
      electronics: '#8b5cf6',
      clothing: '#10b981',
      pharmacy: '#f43f5e',
    }[cat] || '#3b82f6');
    
    const productByCategory = {
      labels: top5.map(p => p.name.substring(0, 18) + (p.name.length > 18 ? '…' : '')),
      datasets: [{
        label: 'Units Sold',
        data: top5.map(() => Math.floor(Math.random() * 120) + 20),
        backgroundColor: top5.map(p => colorByCat(p.category)),
        borderColor: top5.map(p => colorByCat(p.category)),
        borderWidth: 1,
        borderRadius: 6,
      }]
    };

    setChartData({
      salesOverTime,
      categoryDistribution,
      topProducts: topProductsData,
      locationData,
      locationTrends,
      locationProductTrends,
      productByCategory
    });
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 15,
          font: {
            size: 11,
            weight: '600'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1e293b',
        bodyColor: '#475569',
        borderColor: '#e2e8f0',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        boxPadding: 4,
        usePointStyle: true,
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.parsed.y}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(226, 232, 240, 0.5)'
        },
        ticks: {
          color: '#64748b'
        }
      },
      x: {
        grid: {
          color: 'rgba(226, 232, 240, 0.5)'
        },
        ticks: {
          color: '#64748b'
        }
      }
    },
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart'
    },
    interaction: {
      intersect: false,
      mode: 'index'
    }
  };

  if (loading) {
    return (
      <Container>
        <LoadingSpinner>Loading Dashboard Analytics...</LoadingSpinner>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>Retailer Dashboard</Title>
        <UserWelcome>
          Welcome back, {user?.firstName}!
          <RealTimeBadge>
            <Activity size={12} />
            LIVE
          </RealTimeBadge>
        </UserWelcome>
      </Header>

      {/* Stats Grid */}
      <Grid>
        <Card delay="0.0s" color="#3b82f6">
          <StatRow>
            <StatIcon color="#3b82f6">
              <Package size={24} />
            </StatIcon>
            <div>
              <StatValue>{stats.totalProducts}</StatValue>
              <StatLabel>Total Products</StatLabel>
            </div>
          </StatRow>
        </Card>

        <Card delay="0.1s" color="#10b981">
          <StatRow>
            <StatIcon color="#10b981">
              <ShoppingCart size={24} />
            </StatIcon>
            <div>
              <StatValue>{stats.totalOrders}</StatValue>
              <StatLabel>Total Orders</StatLabel>
            </div>
          </StatRow>
        </Card>

        <Card delay="0.2s" color="#f59e0b">
          <StatRow>
            <StatIcon color="#f59e0b">
              <DollarSign size={24} />
            </StatIcon>
            <div>
              <StatValue>₹{stats.totalRevenue.toLocaleString()}</StatValue>
              <StatLabel>Total Revenue</StatLabel>
            </div>
          </StatRow>
        </Card>

        <Card delay="0.3s" color="#ef4444">
          <StatRow>
            <StatIcon color="#ef4444">
              <AlertTriangle size={24} />
            </StatIcon>
            <div>
              <StatValue>{stats.lowStockItems}</StatValue>
              <StatLabel>Low Stock Items</StatLabel>
            </div>
          </StatRow>
        </Card>

        <Card delay="0.4s" color="#8b5cf6">
          <StatRow>
            <StatIcon color="#8b5cf6">
              <Users size={24} />
            </StatIcon>
            <div>
              <StatValue>{stats.activeUsers}</StatValue>
              <StatLabel>Active Users</StatLabel>
            </div>
          </StatRow>
        </Card>

        <Card delay="0.5s" color="#06b6d4">
          <StatRow>
            <StatIcon color="#06b6d4">
              <TrendingUp size={24} />
            </StatIcon>
            <div>
              <StatValue>{stats.conversionRate}%</StatValue>
              <StatLabel>Conversion Rate</StatLabel>
            </div>
          </StatRow>
        </Card>
      </Grid>

      {/* Charts Section */}
      <ChartGrid>
        <ChartCard delay="0.2s">
          <ChartTitleStyled>
            <TrendingUp size={20} />
            Sales Over Time
            <RealTimeBadge>
              <Zap size={12} />
              LIVE
            </RealTimeBadge>
          </ChartTitleStyled>
          <div style={{ height: '300px' }}>
            {chartData.salesOverTime && (
              <Line data={chartData.salesOverTime} options={chartOptions} />
            )}
          </div>
        </ChartCard>

        <ChartCard delay="0.3s">
          <ChartTitleStyled>
            <PieChart size={20} />
            Category Distribution
          </ChartTitleStyled>
          <div style={{ height: '300px' }}>
            {chartData.categoryDistribution && (
              <Doughnut data={chartData.categoryDistribution} options={chartOptions} />
            )}
          </div>
        </ChartCard>
      </ChartGrid>

      {/* Additional Analytics */}
      <ChartGrid>
        <ChartCard delay="0.4s">
          <ChartTitleStyled>
            <MapPin size={20} />
            Location Sales Trends
          </ChartTitleStyled>
          <div style={{ height: '300px' }}>
            {chartData.locationTrends && (
              <Line data={chartData.locationTrends} options={{ 
                ...chartOptions, 
                elements: { line: { tension: 0.45 } } 
              }} />
            )}
          </div>
        </ChartCard>

        <ChartCard delay="0.5s">
          <ChartTitleStyled>
            <BarChart3 size={20} />
            Product Sales by Location
          </ChartTitleStyled>
          <div style={{ height: '300px' }}>
            {chartData.locationProductTrends && (
              <Bar 
                data={chartData.locationProductTrends} 
                options={{
                  ...chartOptions,
                  scales: {
                    x: { 
                      stacked: true,
                      grid: { color: 'rgba(226, 232, 240, 0.5)' }
                    },
                    y: { 
                      beginAtZero: true, 
                      stacked: true,
                      grid: { color: 'rgba(226, 232, 240, 0.5)' }
                    }
                  }
                }}
              />
            )}
          </div>
        </ChartCard>
      </ChartGrid>

      <ChartCard delay="0.6s">
        <ChartTitleStyled>
          <Package size={20} />
          Top Products Performance
        </ChartTitleStyled>
        <div style={{ height: '400px' }}>
          {chartData.productByCategory && (
            <Bar data={chartData.productByCategory} options={{ 
              ...chartOptions, 
              indexAxis: 'y',
              scales: {
                x: { 
                  beginAtZero: true,
                  grid: { color: 'rgba(226, 232, 240, 0.5)' }
                },
                y: {
                  grid: { color: 'rgba(226, 232, 240, 0.5)' }
                }
              }
            }} />
          )}
        </div>
      </ChartCard>

      {/* Location-based Analytics */}
      <ChartTitleStyled style={{ marginBottom: '1.5rem', marginTop: '2rem' }}>
        <MapPin size={20} />
        Regional Performance Analytics
      </ChartTitleStyled>
      <LocationGrid>
        {chartData.locationData && Object.entries(chartData.locationData).map(([location, data], index) => (
          <LocationCard key={location} delay={`${0.7 + index * 0.1}s`}>
            <LocationTitle>
              <MapPin size={18} />
              {location}
            </LocationTitle>
            <LocationStats>
              <LocationStat>Total Sales:</LocationStat>
              <LocationValue>₹{data.sales.toLocaleString()}</LocationValue>
            </LocationStats>
            <LocationStats>
              <LocationStat>Orders Processed:</LocationStat>
              <LocationValue>{data.orders}</LocationValue>
            </LocationStats>
            <LocationStats>
              <LocationStat>Top Performing Products:</LocationStat>
            </LocationStats>
            <ProductList>
              {data.topProducts.map((product, idx) => (
                <ProductItem key={idx}>
                  <ProductName>
                    <Star size={12} color="#f59e0b" fill="#f59e0b" />
                    {product}
                  </ProductName>
                  <ProductSales>
                    <TrendingUp size={12} />
                    {Math.floor(Math.random() * 50) + 10} sales
                  </ProductSales>
                </ProductItem>
              ))}
            </ProductList>
          </LocationCard>
        ))}
      </LocationGrid>
    </Container>
  );
}

// Add missing icon component
const PieChart = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
    <path d="M22 12A10 10 0 0 0 12 2v10z" />
  </svg>
);
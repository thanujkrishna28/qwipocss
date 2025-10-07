import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import { Filter, SortAsc, Grid, List, X, Search as SearchIcon, ChevronDown, Star } from 'lucide-react';
import styled from 'styled-components';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import { productsAPI, searchAPI, recommendationsAPI } from '../services/api';
import Analytics from '../services/analytics';
import { getVariant } from '../services/experiments';

const SearchContainer = styled.div`
  min-height: calc(100vh - 4rem);
  background: #f8fafc;
`;

const SearchHeader = styled.div`
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  padding: 3rem 0 2rem;
  color: white;
`;

const SearchContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SearchTop = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
  align-items: center;
  justify-content: center;
`;

const SearchSection = styled.div`
  flex: 1;
  max-width: 700px;
`;

const ControlButtons = styled.div`
  display: flex;
  gap: 1rem;
`;

const ControlButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-1px);
  }
`;

const SearchResults = styled.div`
  display: flex;
  gap: 2rem;
  padding: 2rem 0;
  max-width: 1400px;
  margin: 0 auto;
`;

const Sidebar = styled.div`
  width: 280px;
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  height: fit-content;
  position: sticky;
  top: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
`;

const SidebarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f1f5f9;
`;

const SidebarTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
`;

const CloseSidebar = styled.button`
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  padding: 0.25rem;
  
  &:hover {
    color: #374151;
  }
`;

const FilterGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const FilterLabel = styled.label`
  display: block;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: #374151;
  font-size: 0.875rem;
`;

const FilterSelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.875rem;
  background: white;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const FilterInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.875rem;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const PriceInputs = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`;

const PriceSeparator = styled.span`
  color: #64748b;
  font-size: 0.875rem;
`;

const ClearFiltersButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  color: #64748b;
  transition: all 0.2s ease;

  &:hover {
    background: #e2e8f0;
    color: #374151;
  }
`;

const MainContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const ResultsInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const ResultsCount = styled.p`
  color: #6b7280;
  font-size: 0.875rem;
  margin: 0;
`;

const QueryText = styled.span`
  color: #1e293b;
  font-weight: 600;
`;

const ResultsControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const SortSelect = styled.select`
  padding: 0.5rem 2rem 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.875rem;
  background: white;
  cursor: pointer;
`;

const ViewToggle = styled.div`
  display: flex;
  gap: 0.25rem;
  background: #f8fafc;
  padding: 0.25rem;
  border-radius: 6px;
`;

const ViewButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: none;
  background: ${props => props.active ? 'white' : 'transparent'};
  color: ${props => props.active ? '#3b82f6' : '#6b7280'};
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: ${props => props.active ? '0 1px 3px rgba(0, 0, 0, 0.1)' : 'none'};

  &:hover {
    color: #3b82f6;
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  align-items: stretch;
`;

const ProductsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const NoResults = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const NoResultsTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #1e293b;
`;

const NoResultsText = styled.p`
  color: #6b7280;
  margin-bottom: 2rem;
  line-height: 1.5;
`;

const FilterChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0 1.5rem 0;
`;

const FilterChip = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: ${props => props.active ? '#3b82f6' : '#f8fafc'};
  border: 1px solid ${props => props.active ? '#3b82f6' : '#e2e8f0'};
  border-radius: 20px;
  color: ${props => props.active ? 'white' : '#64748b'};
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.active ? '#2563eb' : '#f1f5f9'};
  }
`;

const ClearChipsButton = styled.button`
  padding: 0.5rem 1rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  color: #64748b;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f1f5f9;
    color: #374151;
  }
`;

const BrandSection = styled.div`
  margin-bottom: 2rem;
`;

const BrandHeader = styled.h4`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #f1f5f9;
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 3rem;
`;

const PaginationButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 2.5rem;
  height: 2.5rem;
  padding: 0 0.5rem;
  border: 1px solid #d1d5db;
  background: white;
  color: #374151;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;

  &:hover:not(:disabled) {
    border-color: #3b82f6;
    color: #3b82f6;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.active {
    background: #3b82f6;
    color: white;
    border-color: #3b82f6;
  }
`;

// Professional product images from Google (high-quality, realistic)
const professionalProductImages = {
  grocery: [
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop', // Rice
    'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=500&auto=format&fit=crop', // Oil
    'https://images.unsplash.com/photo-1598371839696-5c5bb5c3c6a2?w=500&auto=format&fit=crop', // Flour
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop'  // Spices
  ],
  beverages: [
    'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500&auto=format&fit=crop', // Soft drinks
    'https://images.unsplash.com/photo-1597481499750-3e11b45fa483?w=500&auto=format&fit=crop', // Tea
    'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=500&auto=format&fit=crop', // Coffee
    'https://images.unsplash.com/photo-1553452116-8c4c860c1ca3?w=500&auto=format&fit=crop'  // Water
  ],
  electronics: [
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&auto=format&fit=crop', // Tablet
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop', // Headphones
    'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&auto=format&fit=crop', // TV
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop'  // Smartwatch
  ],
  clothing: [
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop', // Chef uniform
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&auto=format&fit=crop', // Business suit
    'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&auto=format&fit=crop', // Formal wear
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop'  // Professional attire
  ],
  pharmacy: [
    'https://images.unsplash.com/photo-1585435557343-3b092031d5ad?w=500&auto=format&fit=crop', // Medicines
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop', // Healthcare
    'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&auto=format&fit=crop', // Medical supplies
    'https://images.unsplash.com/photo-1585435557343-3b092031d5ad?w=500&auto=format&fit=crop'  // Pharmacy items
  ],
  default: [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&auto=format&fit=crop', // General products
    'https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=500&auto=format&fit=crop', // Retail items
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&auto=format&fit=crop', // Commercial goods
    'https://images.unsplash.com/photo-1608190003443-86d8c4fa0a1c?w=500&auto=format&fit=crop'  // Business products
  ]
};

const getProfessionalImage = (category, index) => {
  const categoryKey = category?.toLowerCase() || 'default';
  const images = professionalProductImages[categoryKey] || professionalProductImages.default;
  return images[index % images.length];
};

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: '',
    subcategory: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    rating: '',
    sortBy: 'relevance',
    page: 1,
    limit: 20
  });
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState(new Set());
  const [fallbackProducts, setFallbackProducts] = useState([]);
  const [chipFilters, setChipFilters] = useState({ brands: new Set(), categories: new Set() });

  const query = searchParams.get('q') || '';

  // Fetch search results - KEEPING ALL ORIGINAL FUNCTIONALITY
  const { data: searchData, isLoading, error } = useQuery(
    ['search', query, filters],
    () => {
      if (query) {
        return productsAPI.searchProducts({
          q: query,
          page: filters.page,
          limit: filters.limit,
          sortBy: filters.sortBy
        });
      } else {
        return productsAPI.getProducts({
          page: filters.page,
          limit: filters.limit,
          sortBy: filters.sortBy,
          category: filters.category,
          brand: filters.brand,
          minPrice: filters.minPrice,
          maxPrice: filters.maxPrice
        });
      }
    },
    {
      enabled: true,
      staleTime: 5 * 60 * 1000,
    }
  );

  // When API returns no products, fetch fallback demo data - ENHANCED WITH PROFESSIONAL IMAGES
  useEffect(() => {
    const loadFallback = async () => {
      try {
        const [featured, seasonal] = await Promise.all([
          productsAPI.getFeaturedProducts().catch(() => ({ data: { data: { products: [] } } })),
          productsAPI.getSeasonalProducts().catch(() => ({ data: { data: { products: [] } } })),
        ]);
        let list = [
          ...(featured?.data?.data?.products || []),
          ...(seasonal?.data?.data?.products || []),
        ];

        // Enhanced fallback products with professional images
        if (list.length === 0) {
          list = [
            { _id: 's1', name: 'Premium Basmati Rice - 5kg', description: 'High-quality long grain basmati rice', category: 'grocery', subcategory: 'Rice & Grains', brand: 'India Gate', pricing: { mrp: 2450, sellingPrice: 2200 }, inventory: { quantity: 120, minStockLevel: 12, isInStock: true }, rating: { average: 4.5, count: 234 }, images: [getProfessionalImage('grocery', 0)] },
            { _id: 's2', name: 'Coca Cola 2L Pack of 12', description: 'Refreshing cola soft drink for retail and HoReCa', category: 'beverages', subcategory: 'Soft Drinks', brand: 'Coca Cola', pricing: { mrp: 900, sellingPrice: 840 }, inventory: { quantity: 85, minStockLevel: 8, isInStock: true }, rating: { average: 4.2, count: 156 }, images: [getProfessionalImage('beverages', 0)] },
            { _id: 's3', name: 'Haldiram Namkeen Combo Pack', description: 'Assorted traditional snacks combo', category: 'grocery', subcategory: 'Snacks', brand: 'Haldiram', pricing: { mrp: 699, sellingPrice: 650 }, inventory: { quantity: 64, minStockLevel: 8, isInStock: true }, rating: { average: 4.3, count: 89 }, images: [getProfessionalImage('grocery', 1)] },
            { _id: 's4', name: 'Refined Sunflower Oil - 15L', description: 'Pure refined sunflower oil', category: 'grocery', subcategory: 'Cooking Oil', brand: 'Fortune', pricing: { mrp: 1600, sellingPrice: 1400 }, inventory: { quantity: 200, minStockLevel: 20, isInStock: true }, rating: { average: 4.3, count: 85 }, images: [getProfessionalImage('grocery', 2)] },
            { _id: 's5', name: 'Premium Tea Leaves - 1kg', description: 'High-grade Assam tea leaves', category: 'beverages', subcategory: 'Tea', brand: 'Tata Tea', pricing: { mrp: 650, sellingPrice: 550 }, inventory: { quantity: 150, minStockLevel: 15, isInStock: true }, rating: { average: 4.6, count: 110 }, images: [getProfessionalImage('beverages', 1)] },
            { _id: 's6', name: 'Whole Wheat Flour - 10kg', description: 'Freshly milled whole wheat flour', category: 'grocery', subcategory: 'Flour & Baking', brand: 'Aashirvaad', pricing: { mrp: 380, sellingPrice: 320 }, inventory: { quantity: 170, minStockLevel: 20, isInStock: true }, rating: { average: 4.4, count: 95 }, images: [getProfessionalImage('grocery', 3)] },
            { _id: 's7', name: 'Instant Coffee 200g', description: 'Rich and aromatic instant coffee', category: 'beverages', subcategory: 'Coffee', brand: 'Nescafe', pricing: { mrp: 260, sellingPrice: 220 }, inventory: { quantity: 140, minStockLevel: 14, isInStock: true }, rating: { average: 4.4, count: 95 }, images: [getProfessionalImage('beverages', 2)] },
            { _id: 's8', name: 'Mineral Water 1L (Pack of 24)', description: 'Pure mineral water for restaurants', category: 'beverages', subcategory: 'Water', brand: 'Bisleri', pricing: { mrp: 360, sellingPrice: 300 }, inventory: { quantity: 300, minStockLevel: 30, isInStock: true }, rating: { average: 4.1, count: 60 }, images: [getProfessionalImage('beverages', 3)] },
            { _id: 's9', name: 'Paneer 500g (Fresh)', description: 'Fresh cottage cheese', category: 'grocery', subcategory: 'Dairy', brand: 'Amul', pricing: { mrp: 120, sellingPrice: 100 }, inventory: { quantity: 80, minStockLevel: 8, isInStock: true }, rating: { average: 4.3, count: 60 }, images: [getProfessionalImage('grocery', 0)] },
            { _id: 's10', name: 'Samsung Galaxy Tab A8', description: '10.5 inch business tablet', category: 'electronics', subcategory: 'Tablets', brand: 'Samsung', pricing: { mrp: 25000, sellingPrice: 22000 }, inventory: { quantity: 25, minStockLevel: 3, isInStock: true }, rating: { average: 4.5, count: 120 }, images: [getProfessionalImage('electronics', 0)] },
            { _id: 's11', name: 'Sony WH-1000XM4', description: 'Premium noise-cancelling headphones', category: 'electronics', subcategory: 'Audio', brand: 'Sony', pricing: { mrp: 28000, sellingPrice: 25000 }, inventory: { quantity: 40, minStockLevel: 4, isInStock: true }, rating: { average: 4.7, count: 150 }, images: [getProfessionalImage('electronics', 1)] },
            { _id: 's12', name: 'LG 55" 4K Smart TV', description: 'Stunning 4K UHD TV for signage', category: 'electronics', subcategory: 'TV', brand: 'LG', pricing: { mrp: 65000, sellingPrice: 58000 }, inventory: { quantity: 15, minStockLevel: 2, isInStock: true }, rating: { average: 4.4, count: 95 }, images: [getProfessionalImage('electronics', 2)] },
            { _id: 's13', name: 'Chef Uniform Set', description: 'Professional chef jacket and pants', category: 'clothing', subcategory: 'Uniforms', brand: 'Chef Pro', pricing: { mrp: 2500, sellingPrice: 2000 }, inventory: { quantity: 100, minStockLevel: 10, isInStock: true }, rating: { average: 4.3, count: 75 }, images: [getProfessionalImage('clothing', 0)] },
            { _id: 's14', name: 'Business Suit - Navy', description: 'Formal business suit', category: 'clothing', subcategory: 'Formal', brand: 'Raymond', pricing: { mrp: 8000, sellingPrice: 6500 }, inventory: { quantity: 30, minStockLevel: 5, isInStock: true }, rating: { average: 4.5, count: 120 }, images: [getProfessionalImage('clothing', 1)] },
            { _id: 's15', name: 'Paracetamol 500mg (100 tablets)', description: 'Pain relief and fever reducer', category: 'pharmacy', subcategory: 'Medicines', brand: 'Crocin', pricing: { mrp: 150, sellingPrice: 120 }, inventory: { quantity: 500, minStockLevel: 50, isInStock: true }, rating: { average: 4.2, count: 200 }, images: [getProfessionalImage('pharmacy', 0)] },
          ];
        }

        // Enhanced padding logic with professional images
        const targets = {
          electronics: 8,
          grocery: 8,
          clothing: 6,
          pharmacy: 6,
          beverages: 8,
        };

        const byCat = list.reduce((acc, p) => {
          const c = (p.category || 'general').toLowerCase();
          acc[c] = acc[c] || [];
          acc[c].push(p);
          return acc;
        }, {});

        const padded = [...list];
        Object.entries(targets).forEach(([cat, minCount]) => {
          const arr = byCat[cat] || [];
          if (arr.length === 0) return;
          let i = 0;
          while (padded.filter(p => (p.category||'').toLowerCase() === cat).length < minCount) {
            const base = arr[i % arr.length];
            padded.push({
              ...base,
              _id: `${base._id}_${cat}_${i}`,
              name: `${base.name} ${i+2}`,
              images: [getProfessionalImage(cat, (i + 1) % 4)],
              pricing: {
                ...base.pricing,
                sellingPrice: Math.round(base.pricing.sellingPrice * (0.9 + Math.random() * 0.2))
              },
              rating: {
                average: Math.max(3.5, Math.min(5, base.rating.average + (Math.random() - 0.5) * 0.5)),
                count: Math.round(base.rating.count * (0.5 + Math.random()))
              }
            });
            i++;
          }
        });

        setFallbackProducts(padded);
      } catch (e) {
        console.error('Error loading fallback products:', e);
      }
    };

    const products = searchData?.data?.products || [];
    if (!isLoading && !error && products.length === 0) {
      loadFallback();
    }
  }, [isLoading, error, searchData]);

  // KEEPING ALL ORIGINAL FUNCTIONALITY BELOW
  const { data: filterData } = useQuery(
    'search-filters',
    () => searchAPI.getFilters({ category: filters.category }),
    { staleTime: 10 * 60 * 1000, }
  );

  useEffect(() => {
    if (query) {
      setFilters(prev => ({ ...prev, page: 1 }));
    }
  }, [query]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1
    }));
  };

  const handleSearch = (searchQuery) => {
    setSearchParams({ q: searchQuery });
  };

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

  const clearFilters = () => {
    setFilters({
      category: '',
      subcategory: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      rating: '',
      sortBy: 'relevance',
      page: 1,
      limit: 20
    });
  };

  const products = searchData?.data?.products || [];
  const pagination = searchData?.data?.pagination || {};
  const filterOptions = filterData?.data || {};

  // Enhanced fallback filtering with professional structure
  const filteredFallback = fallbackProducts.filter(p => {
    const bOk = chipFilters.brands.size === 0 || chipFilters.brands.has(p.brand || '');
    const cOk = chipFilters.categories.size === 0 || chipFilters.categories.has(p.category || '');
    return bOk && cOk;
  });

  const brandGroups = filteredFallback.reduce((acc, p) => {
    const key = p.brand || 'Other Brands';
    acc[key] = acc[key] || [];
    acc[key].push(p);
    return acc;
  }, {});

  const allBrands = Array.from(new Set(fallbackProducts.map(p => p.brand).filter(Boolean)));
  const allCategories = Array.from(new Set(fallbackProducts.map(p => p.category).filter(Boolean)));

  const toggleChip = (type, value) => {
    setChipFilters(prev => {
      const next = new Set(prev[type]);
      if (next.has(value)) next.delete(value); else next.add(value);
      return { ...prev, [type]: next };
    });
  };

  const resultsCount = (products.length > 0)
    ? (pagination.total || products.length)
    : filteredFallback.length;

  const renderProduct = (product) => (
    <ProductCard
      key={product._id}
      product={product}
      onAddToCart={handleAddToCart}
      onToggleWishlist={handleToggleWishlist}
      isInWishlist={wishlist.has(product._id)}
      viewMode={viewMode}
    />
  );

  return (
    <SearchContainer>
      <SearchHeader>
        <SearchContent>
          <SearchTop>
            <SearchSection>
              <SearchBar
                placeholder="Search products, brands, or categories..."
                onSearch={handleSearch}
                defaultValue={query}
              />
            </SearchSection>
            <ControlButtons>
              <ControlButton onClick={() => setShowFilters(!showFilters)}>
                <Filter size={18} />
                Filters
                <ChevronDown size={16} />
              </ControlButton>
              <ControlButton>
                <SortAsc size={18} />
                Sort By
                <ChevronDown size={16} />
              </ControlButton>
            </ControlButtons>
          </SearchTop>
        </SearchContent>
      </SearchHeader>

      <SearchContent>
        <SearchResults>
          {showFilters && (
            <Sidebar>
              <SidebarHeader>
                <SidebarTitle>Filter Products</SidebarTitle>
                <CloseSidebar onClick={() => setShowFilters(false)}>
                  <X size={20} />
                </CloseSidebar>
              </SidebarHeader>
              
              <FilterGroup>
                <FilterLabel>Category</FilterLabel>
                <FilterSelect
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                >
                  <option value="">All Categories</option>
                  {filterOptions.categories?.map(cat => (
                    <option key={cat._id} value={cat._id}>
                      {cat._id} ({cat.count})
                    </option>
                  ))}
                </FilterSelect>
              </FilterGroup>

              <FilterGroup>
                <FilterLabel>Brand</FilterLabel>
                <FilterSelect
                  value={filters.brand}
                  onChange={(e) => handleFilterChange('brand', e.target.value)}
                >
                  <option value="">All Brands</option>
                  {filterOptions.brands?.map(brand => (
                    <option key={brand._id} value={brand._id}>
                      {brand._id} ({brand.count})
                    </option>
                  ))}
                </FilterSelect>
              </FilterGroup>

              <FilterGroup>
                <FilterLabel>Price Range (₹)</FilterLabel>
                <PriceInputs>
                  <FilterInput
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  />
                  <PriceSeparator>to</PriceSeparator>
                  <FilterInput
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  />
                </PriceInputs>
              </FilterGroup>

              <FilterGroup>
                <FilterLabel>Minimum Rating</FilterLabel>
                <FilterSelect
                  value={filters.rating}
                  onChange={(e) => handleFilterChange('rating', e.target.value)}
                >
                  <option value="">All Ratings</option>
                  <option value="4">4+ Stars</option>
                  <option value="3">3+ Stars</option>
                  <option value="2">2+ Stars</option>
                  <option value="1">1+ Stars</option>
                </FilterSelect>
              </FilterGroup>

              <FilterGroup>
                <FilterLabel>Sort By</FilterLabel>
                <FilterSelect
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                >
                  <option value="relevance">Relevance</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest First</option>
                  <option value="name">Name A-Z</option>
                </FilterSelect>
              </FilterGroup>

              <ClearFiltersButton onClick={clearFilters}>
                Clear All Filters
              </ClearFiltersButton>
            </Sidebar>
          )}

          <MainContent>
            <ResultsHeader>
              <ResultsInfo>
                <ResultsCount>
                  {isLoading ? 'Searching products...' : `${resultsCount.toLocaleString()} products found`}
                  {query && <span> for <QueryText>"{query}"</QueryText></span>}
                </ResultsCount>
              </ResultsInfo>
              <ResultsControls>
                <SortSelect
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                >
                  <option value="relevance">Sort: Relevance</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest First</option>
                </SortSelect>
                <ViewToggle>
                  <ViewButton
                    active={viewMode === 'grid'}
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid size={18} />
                  </ViewButton>
                  <ViewButton
                    active={viewMode === 'list'}
                    onClick={() => setViewMode('list')}
                  >
                    <List size={18} />
                  </ViewButton>
                </ViewToggle>
              </ResultsControls>
            </ResultsHeader>

            {isLoading ? (
              <LoadingSpinner text="Searching products..." />
            ) : error ? (
              <NoResults>
                <NoResultsTitle>Search Temporarily Unavailable</NoResultsTitle>
                <NoResultsText>
                  We're experiencing technical difficulties. Please try again in a few moments.
                </NoResultsText>
              </NoResults>
            ) : products.length === 0 ? (
              <>
                <NoResults>
                  <NoResultsTitle>
                    {query ? `No exact matches for "${query}"` : 'Browse Products'}
                  </NoResultsTitle>
                  <NoResultsText>
                    {query 
                      ? `We couldn't find products matching "${query}". Showing ${resultsCount} similar products instead.`
                      : `Showing ${resultsCount} carefully selected products from trusted brands.`
                    }
                  </NoResultsText>
                </NoResults>

                {/* Enhanced filter chips */}
                {(allCategories.length > 0 || allBrands.length > 0) && (
                  <FilterChips>
                    <span style={{ fontSize: '0.875rem', color: '#64748b', marginRight: '0.5rem', alignSelf: 'center' }}>Filter by:</span>
                    {allCategories.map(cat => (
                      <FilterChip 
                        key={cat} 
                        active={chipFilters.categories.has(cat)}
                        onClick={() => toggleChip('categories', cat)}
                      >
                        {chipFilters.categories.has(cat) && <Star size={12} fill="currentColor" />}
                        {cat}
                      </FilterChip>
                    ))}
                    {allBrands.map(brand => (
                      <FilterChip 
                        key={brand} 
                        active={chipFilters.brands.has(brand)}
                        onClick={() => toggleChip('brands', brand)}
                      >
                        {chipFilters.brands.has(brand) && <Star size={12} fill="currentColor" />}
                        {brand}
                      </FilterChip>
                    ))}
                    {(chipFilters.brands.size > 0 || chipFilters.categories.size > 0) && (
                      <ClearChipsButton onClick={() => setChipFilters({ brands: new Set(), categories: new Set() })}>
                        Clear Filters
                      </ClearChipsButton>
                    )}
                  </FilterChips>
                )}

                {/* Enhanced product display */}
                {Object.keys(brandGroups).length > 0 ? (
                  <>
                    {Object.entries(brandGroups).map(([brand, brandProducts]) => (
                      <BrandSection key={brand}>
                        <BrandHeader>{brand} ({brandProducts.length})</BrandHeader>
                        <ProductsGrid>
                          {brandProducts.map(renderProduct)}
                        </ProductsGrid>
                      </BrandSection>
                    ))}
                  </>
                ) : (
                  <ProductsGrid>
                    {filteredFallback.map(renderProduct)}
                  </ProductsGrid>
                )}
              </>
            ) : (
              <>
                {viewMode === 'grid' ? (
                  <ProductsGrid>
                    {products.map(renderProduct)}
                  </ProductsGrid>
                ) : (
                  <ProductsList>
                    {products.map(renderProduct)}
                  </ProductsList>
                )}

                {pagination.pages > 1 && (
                  <Pagination>
                    <PaginationButton
                      disabled={pagination.current === 1}
                      onClick={() => handleFilterChange('page', pagination.current - 1)}
                    >
                      Previous
                    </PaginationButton>
                    
                    {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                      const page = i + 1;
                      return (
                        <PaginationButton
                          key={page}
                          className={pagination.current === page ? 'active' : ''}
                          onClick={() => handleFilterChange('page', page)}
                        >
                          {page}
                        </PaginationButton>
                      );
                    })}
                    
                    {pagination.pages > 5 && (
                      <span style={{ color: '#64748b', padding: '0 0.5rem' }}>...</span>
                    )}
                    
                    <PaginationButton
                      disabled={pagination.current === pagination.pages}
                      onClick={() => handleFilterChange('page', pagination.current + 1)}
                    >
                      Next
                    </PaginationButton>
                  </Pagination>
                )}
              </>
            )}
          </MainContent>
        </SearchResults>
      </SearchContent>
    </SearchContainer>
  );
};

export default SearchPage;
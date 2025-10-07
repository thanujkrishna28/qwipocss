import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Search, 
  User, 
  LogOut, 
  Menu, 
  X,
  ShoppingCart,
  Bell,
  BarChart3,
  Package,
  Users,
  Home,
  Phone,
  ChevronDown
} from 'lucide-react';
import styled from 'styled-components';
import { useCart } from '../contexts/CartContext';

const NavbarContainer = styled.nav`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const NavbarContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4rem;
`;

const LogoSection = styled.div`
  display: flex;
  align-items: center;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  text-decoration: none;
  
  &:hover {
    opacity: 0.9;
  }
`;

const LogoIcon = styled.div`
  width: 2rem;
  height: 2rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1rem;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
  margin-right: 1rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.1);
  }

  &.active {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.2);
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const CartButton = styled(Link)`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  text-decoration: none;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ef4444;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const UserMenu = styled.div`
  position: relative;
`;

const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 6px;
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9rem;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const UserAvatar = styled.div`
  width: 2rem;
  height: 2rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 0.8rem;
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.5rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  min-width: 12rem;
  z-index: 1000;
  display: ${props => props.isOpen ? 'block' : 'none'};
`;

const DropdownItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: #374151;
  text-decoration: none;
  font-size: 0.875rem;
  transition: background-color 0.2s ease;
  border-bottom: 1px solid #f3f4f6;
  
  &:hover {
    background: #f9fafb;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem 1rem;
  background: none;
  border: none;
  color: #dc2626;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-top: 1px solid #f3f4f6;
  
  &:hover {
    background: #fef2f2;
  }
`;

const AuthButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const AuthButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  
  &.login {
    color: white;
    background: rgba(255, 255, 255, 0.1);
    
    &:hover {
      background: rgba(255, 255, 255, 0.2);
    }
  }
  
  &.register {
    color: #667eea;
    background: white;
    
    &:hover {
      background: #f8fafc;
    }
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
  }
`;

const MobileMenuContent = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const MobileNavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #374151;
  text-decoration: none;
  font-weight: 500;
  padding: 0.75rem 0;
  border-bottom: 1px solid #f3f4f6;
  font-size: 0.9rem;
  
  &:hover {
    color: #667eea;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const MobileLogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem 0;
  background: none;
  border: none;
  color: #dc2626;
  font-weight: 500;
  cursor: pointer;
  font-size: 0.9rem;
  border-top: 1px solid #f3f4f6;
  margin-top: 0.5rem;
`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  const toggleUserMenu = (e) => {
    e.stopPropagation();
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setIsUserMenuOpen(false);
    };

    if (isUserMenuOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isUserMenuOpen]);

  return (
    <NavbarContainer>
      <NavbarContent>
        <LogoSection>
          <Logo to="/">
            <LogoIcon>Q</LogoIcon>
            Qwipo
          </Logo>
        </LogoSection>

        <NavLinks>
          <NavLink to="/" className={location.pathname === '/' ? 'active' : ''}>
            <Home size={16} /> Home
          </NavLink>
          <NavLink to="/search" className={location.pathname.startsWith('/search') ? 'active' : ''}>
            <Search size={16} /> Search
          </NavLink>
          <NavLink to="/recommendations" className={location.pathname.startsWith('/recommendations') ? 'active' : ''}>
            <Bell size={16} /> Recommendations
          </NavLink>
          {user?.userType === 'retailer' && (
            <NavLink to="/dashboard/retailer" className={location.pathname.startsWith('/dashboard/retailer') ? 'active' : ''}>
              <BarChart3 size={16} /> Dashboard
            </NavLink>
          )}
          {user?.userType === 'distributor' && (
            <NavLink to="/dashboard/distributor" className={location.pathname.startsWith('/dashboard/distributor') ? 'active' : ''}>
              <Package size={16} /> Dashboard
            </NavLink>
          )}
          <NavLink to="/about" className={location.pathname.startsWith('/about') ? 'active' : ''}>
            <Users size={16} /> About
          </NavLink>
          <NavLink to="/contact" className={location.pathname.startsWith('/contact') ? 'active' : ''}>
            <Phone size={16} /> Contact
          </NavLink>
        </NavLinks>

        <UserSection>
          <CartButton to="/cart" title="Cart">
            <ShoppingCart size={18} />
            {totalCount > 0 && <CartBadge>{totalCount}</CartBadge>}
          </CartButton>
          
          {user ? (
            <UserMenu>
              <UserButton onClick={toggleUserMenu}>
                <UserAvatar>
                  {user.firstName?.charAt(0) || 'U'}
                </UserAvatar>
                <ChevronDown size={14} />
              </UserButton>
              
              <DropdownMenu isOpen={isUserMenuOpen}>
                <DropdownItem to="/profile" onClick={() => setIsUserMenuOpen(false)}>
                  <User size={16} />
                  Profile
                </DropdownItem>
                {user.userType === 'retailer' && (
                  <DropdownItem to="/dashboard/retailer" onClick={() => setIsUserMenuOpen(false)}>
                    <BarChart3 size={16} />
                    Dashboard
                  </DropdownItem>
                )}
                {user.userType === 'distributor' && (
                  <DropdownItem to="/dashboard/distributor" onClick={() => setIsUserMenuOpen(false)}>
                    <Package size={16} />
                    Dashboard
                  </DropdownItem>
                )}
                <LogoutButton onClick={handleLogout}>
                  <LogOut size={16} />
                  Logout
                </LogoutButton>
              </DropdownMenu>
            </UserMenu>
          ) : (
            <AuthButtons>
              <AuthButton to="/login" className="login">
                Login
              </AuthButton>
              <AuthButton to="/register" className="register">
                Register
              </AuthButton>
            </AuthButtons>
          )}

          <MobileMenuButton onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </MobileMenuButton>
        </UserSection>
      </NavbarContent>

      <MobileMenu isOpen={isMobileMenuOpen}>
        <MobileMenuContent>
          <MobileNavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>
            <Home size={16} />
            Home
          </MobileNavLink>
          <MobileNavLink to="/search" onClick={() => setIsMobileMenuOpen(false)}>
            <Search size={16} />
            Search
          </MobileNavLink>
          <MobileNavLink to="/recommendations" onClick={() => setIsMobileMenuOpen(false)}>
            <Bell size={16} />
            Recommendations
          </MobileNavLink>
          {user?.userType === 'retailer' && (
            <MobileNavLink to="/dashboard/retailer" onClick={() => setIsMobileMenuOpen(false)}>
              <BarChart3 size={16} />
              Dashboard
            </MobileNavLink>
          )}
          {user?.userType === 'distributor' && (
            <MobileNavLink to="/dashboard/distributor" onClick={() => setIsMobileMenuOpen(false)}>
              <Package size={16} />
              Dashboard
            </MobileNavLink>
          )}
          <MobileNavLink to="/about" onClick={() => setIsMobileMenuOpen(false)}>
            <Users size={16} />
            About
          </MobileNavLink>
          <MobileNavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
            <Phone size={16} />
            Contact
          </MobileNavLink>
          {user && (
            <>
              <MobileLogoutButton
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
              >
                <LogOut size={16} />
                Logout
              </MobileLogoutButton>
            </>
          )}
        </MobileMenuContent>
      </MobileMenu>
    </NavbarContainer>
  );
};
export default Navbar;
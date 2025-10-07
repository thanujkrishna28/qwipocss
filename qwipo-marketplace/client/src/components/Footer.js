import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin 
} from 'lucide-react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: #0f172a;
  color: #e2e8f0;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 3rem 1rem;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const BrandSection = styled.div`
  max-width: 400px;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 800;
  color: #ffffff;
  text-decoration: none;
  margin-bottom: 1.5rem;
  
  &:hover {
    color: #3b82f6;
  }
`;

const LogoIcon = styled.div`
  width: 48px;
  height: 48px;
  background: #3b82f6;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1.25rem;
`;

const BrandDescription = styled.p`
  line-height: 1.6;
  color: #94a3b8;
  margin-bottom: 1.5rem;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #cbd5e1;
  font-size: 0.875rem;
`;

const ContactIcon = styled.div`
  width: 20px;
  height: 20px;
  color: #3b82f6;
  flex-shrink: 0;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: #1e293b;
  border-radius: 10px;
  color: #cbd5e1;
  text-decoration: none;
  transition: all 0.2s ease;
  
  &:hover {
    background: #3b82f6;
    color: #ffffff;
    transform: translateY(-2px);
  }
`;

const FooterSection = styled.div`
  h3 {
    font-size: 1.125rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: #ffffff;
  }
  
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  li { 
    margin-bottom: 0.75rem; 
  }
  
  a {
    color: #94a3b8;
    text-decoration: none;
    font-size: 0.875rem;
    transition: all 0.2s ease;
    
    &:hover {
      color: #3b82f6;
    }
  }
`;

const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 2rem;
  border-top: 1px solid #334155;
  color: #cbd5e1;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const Copyright = styled.p`
  color: #94a3b8;
  font-size: 0.875rem;
  margin: 0;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  
  @media (max-width: 640px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }
`;

const FooterLink = styled(Link)`
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s ease;
  
  &:hover {
    color: #3b82f6;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          <BrandSection>
            <Logo to="/">
              <LogoIcon>Q</LogoIcon>
              Qwipo
            </Logo>
            <BrandDescription>
              The ultimate B2B marketplace powered by AI. Connect with suppliers, 
              discover products, and grow your business with confidence.
            </BrandDescription>
            <ContactInfo>
              <ContactItem>
                <ContactIcon>
                  <Mail size={20} />
                </ContactIcon>
                support@qwipo.com
              </ContactItem>
              <ContactItem>
                <ContactIcon>
                  <Phone size={20} />
                </ContactIcon>
                +1 (555) 123-4567
              </ContactItem>
              <ContactItem>
                <ContactIcon>
                  <MapPin size={20} />
                </ContactIcon>
                123 Business St, City, State 12345
              </ContactItem>
            </ContactInfo>
            <SocialLinks>
              <SocialLink href="#" aria-label="Facebook">
                <Facebook size={20} />
              </SocialLink>
              <SocialLink href="#" aria-label="Twitter">
                <Twitter size={20} />
              </SocialLink>
              <SocialLink href="#" aria-label="Instagram">
                <Instagram size={20} />
              </SocialLink>
              <SocialLink href="#" aria-label="LinkedIn">
                <Linkedin size={20} />
              </SocialLink>
            </SocialLinks>
          </BrandSection>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <FooterSection>
              <h3>Services</h3>
              <ul>
                <li><Link to="/recommendations">AI Recommendations</Link></li>
                <li><Link to="/search">Smart Search</Link></li>
                <li><Link to="/bundles">Product Bundles</Link></li>
                <li><Link to="/analytics">Business Analytics</Link></li>
                <li><Link to="/support">Customer Support</Link></li>
              </ul>
            </FooterSection>

            <FooterSection>
              <h3>Support</h3>
              <ul>
                <li><Link to="/help">Help Center</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
                <li><Link to="/shipping">Shipping Info</Link></li>
                <li><Link to="/returns">Returns</Link></li>
                <li><Link to="/warranty">Warranty</Link></li>
                <li><Link to="/contact">Contact Support</Link></li>
              </ul>
            </FooterSection>
          </div>
        </FooterGrid>

        <FooterBottom>
          <Copyright>
            © 2024 Qwipo Marketplace. All rights reserved.
          </Copyright>
          <FooterLinks>
            <FooterLink to="/privacy">Privacy</FooterLink>
            <FooterLink to="/terms">Terms</FooterLink>
            <FooterLink to="/cookies">Cookies</FooterLink>
            <FooterLink to="/sitemap">Sitemap</FooterLink>
          </FooterLinks>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
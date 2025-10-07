import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import { Lock, ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const Card = styled.div`
  width: 100%;
  max-width: 480px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.15);
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 1.75rem;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: #64748b;
  margin-bottom: 1.5rem;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1rem;
  transition: color .2s ease;
  &:hover { color: #374151; }
`;

const Form = styled.form`
  display: grid;
  gap: 1rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.875rem 1rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.95rem;
  transition: all 0.2s ease;
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102,126,234,0.12);
  }
  &.error { border-color: #ef4444; }
`;

const ErrorText = styled.span`
  color: #ef4444;
  font-size: 0.75rem;
  font-weight: 600;
`;

const Button = styled.button`
  width: 100%;
  padding: 0.9rem 1.25rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: transform .15s ease;
  &:hover { transform: translateY(-1px); }
  &:disabled { opacity: .6; cursor: not-allowed; }
`;

const ResetPassword = () => {
  const { resetPassword } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const token = searchParams.get('token') || '';

  const { register, handleSubmit, watch, formState: { errors, isValid } } = useForm({ mode: 'onChange' });

  const onSubmit = async ({ password }) => {
    if (!token) {
      toast.error('Invalid or missing reset token');
      return;
    }
    setSubmitting(true);
    try {
      const result = await resetPassword(token, password);
      if (result.success) {
        toast.success(result.message || 'Password reset successful. Please sign in.');
        navigate('/login');
      } else {
        toast.error(result.message || 'Password reset failed');
      }
    } catch (e) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container>
      <Card>
        <BackLink to="/login"><ArrowLeft size={16} /> Back to Login</BackLink>
        <Title>Reset Password</Title>
        <Subtitle>Enter your new password below to regain access to your account.</Subtitle>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <Label htmlFor="password"><Lock size={16} /> New Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your new password"
              className={errors.password ? 'error' : ''}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
              })}
            />
            {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
          </div>

          <div>
            <Label htmlFor="confirm">Confirm Password</Label>
            <Input
              id="confirm"
              type="password"
              placeholder="Re-enter your new password"
              className={errors.confirm ? 'error' : ''}
              {...register('confirm', {
                validate: (val) => val === watch('password') || 'Passwords do not match',
              })}
            />
            {errors.confirm && <ErrorText>{errors.confirm.message}</ErrorText>}
          </div>

          <Button type="submit" disabled={!isValid || submitting}>
            {submitting ? 'Resetting...' : 'Reset Password'}
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default ResetPassword;

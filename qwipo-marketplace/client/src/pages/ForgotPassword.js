import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import { Mail, ArrowLeft, CheckCircle, Info, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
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

const InfoBanner = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  color: #0c4a6e;
  border-radius: 12px;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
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

const SmallNote = styled.p`
  color: #64748b;
  font-size: 0.8rem;
  margin: 0.25rem 0 0;
`;

const SuccessWrap = styled.div`
  text-align: center;
  padding: 0.5rem 0 0.25rem;
`;

const OTPGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 48px);
  gap: 0.5rem;
  justify-content: center;
  margin: 0.75rem 0 0.25rem;
`;

const OTPInput = styled.input`
  width: 48px;
  height: 56px;
  text-align: center;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  font-size: 1.25rem;
  font-weight: 700;
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102,126,234,0.12);
  }
`;

const ForgotPassword = () => {
  const { forgotPasswordOTP, resetPasswordWithOTP } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [emailState, setEmailState] = useState('');
  const [resendIn, setResendIn] = useState(0);
  const [otpArray, setOtpArray] = useState(['', '', '', '', '', '']);
  const [lockout, setLockout] = useState(false);
  const [lockoutMsg, setLockoutMsg] = useState('');

  const { register, handleSubmit, watch, reset, formState: { errors, isValid } } = useForm({ mode: 'onChange' });

  // Prefer a client env var if present, else fall back to server-configured default shared by you
  const senderEmail = useMemo(() => {
    return process.env.REACT_APP_EMAIL_FROM || 'noreply@qwipo-marketplace.com';
  }, []);

  const onSubmit = async ({ email }) => {
    setSubmitting(true);
    try {
      const result = await forgotPasswordOTP(email);
      if (result.success) {
        setSent(true);
        toast.success(result.message || 'Reset email sent. Check your inbox.');
        setEmailState(email);
        setResendIn(60);
      } else {
        toast.error(result.message || 'Failed to send reset email');
      }
    } catch (e) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle resend countdown
  useEffect(() => {
    if (!sent || resendIn <= 0) return;
    const t = setInterval(() => setResendIn((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [sent, resendIn]);

  const handleResend = async () => {
    if (resendIn > 0 || !emailState) return;
    setSubmitting(true);
    try {
      const result = await forgotPasswordOTP(emailState);
      if (result.success) {
        toast.success('OTP resent');
        setResendIn(60);
      } else {
        toast.error(result.message || 'Failed to resend OTP');
      }
    } catch (e) {
      toast.error('Could not resend OTP');
    } finally {
      setSubmitting(false);
    }
  };

  const onVerifyAndReset = async ({ otp, password, confirm }) => {
    // If user used the 6-box UI, prefer that value
    const otpValue = otpArray.join('').trim() || otp;
    if (password !== confirm) {
      toast.error('Passwords do not match');
      return;
    }
    if (!/^\d{6}$/.test(otpValue)) {
      toast.error('OTP must be 6 digits');
      return;
    }
    setSubmitting(true);
    try {
      const result = await resetPasswordWithOTP(emailState, otpValue, password);
      if (result.success) {
        toast.success('Password reset successful. Please sign in.');
        navigate('/login');
      } else {
        // Handle lockout (rate limit) and expiry messages explicitly
        if (result.statusCode === 429) {
          setLockout(true);
          const msg = result.message || 'Too many attempts. Please request a new OTP.';
          setLockoutMsg(msg);
          toast.error(msg);
        } else if ((result.message || '').toLowerCase().includes('expired')) {
          toast.error('OTP expired. Please request a new OTP.');
        } else {
          toast.error(result.message || 'Password reset failed');
        }
      }
    } catch (e) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Helpers for OTP UI
  const maskEmail = (email) => {
    if (!email) return '';
    const [user, domain] = email.split('@');
    if (!domain) return email;
    const maskedUser = user.length <= 2 ? user[0] + '*' : user[0] + '*'.repeat(Math.max(1, user.length - 2)) + user[user.length - 1];
    return `${maskedUser}@${domain}`;
  };

  const handleOTPChange = (index, value) => {
    if (!/^\d?$/.test(value)) return; // allow single digit only
    const next = [...otpArray];
    next[index] = value;
    setOtpArray(next);
    // Move focus to next input
    if (value && index < 5) {
      const el = document.getElementById(`otp-${index + 1}`);
      el && el.focus();
    }
  };

  const handleOTPKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpArray[index] && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      prev && prev.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      prev && prev.focus();
    }
    if (e.key === 'ArrowRight' && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next && next.focus();
    }
  };

  const handleOTPPaste = (e) => {
    const pasted = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    if (pasted.length) {
      const next = pasted.split('');
      while (next.length < 6) next.push('');
      setOtpArray(next);
      // Focus last filled
      const idx = Math.min(pasted.length - 1, 5);
      const el = document.getElementById(`otp-${idx}`);
      el && el.focus();
      e.preventDefault();
    }
  };

  return (
    <Container>
      <Card>
        <BackLink to="/login"><ArrowLeft size={16} /> Back to Login</BackLink>
        <Title>Forgot Password</Title>
        <Subtitle>Enter the email associated with your account. We’ll send you a one-time OTP to reset your password.</Subtitle>
        {!sent ? (
          <>
            <InfoBanner>
              <Info size={18} style={{ marginTop: 2 }} />
              <div>
                For security, the reset link will be sent from <strong>{senderEmail}</strong>.
                <SmallNote>Didn’t receive it? Check spam/junk folders and ensure your inbox isn’t full.</SmallNote>
              </div>
            </InfoBanner>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <div>
                <Label htmlFor="email"><Mail size={16} /> Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@business.com"
                  className={errors.email ? 'error' : ''}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' },
                  })}
                />
                {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
              </div>

              <Button type="submit" disabled={!isValid || submitting}>
                {submitting ? 'Sending...' : 'Send Reset Link'}
              </Button>
              <SmallNote>
                By continuing you agree to receive a one-time password reset email.
              </SmallNote>
            </Form>
          </>
        ) : (
          <>
            <SuccessWrap>
              <CheckCircle size={40} color="#16a34a" />
              <Title style={{ fontSize: '1.25rem', marginTop: '0.5rem' }}>OTP Sent</Title>
              <Subtitle>
                Enter the 6-digit OTP sent to <strong>{maskEmail(emailState)}</strong> and choose your new password.
              </Subtitle>
            </SuccessWrap>

            <Form onSubmit={handleSubmit(onVerifyAndReset)}>
              <div>
                <Label htmlFor="otp">OTP</Label>
                <OTPGrid onPaste={handleOTPPaste}>
                  {otpArray.map((val, idx) => (
                    <OTPInput
                      key={idx}
                      id={`otp-${idx}`}
                      value={val}
                      onChange={(e) => handleOTPChange(idx, e.target.value.replace(/\D/g, ''))}
                      onKeyDown={(e) => handleOTPKeyDown(idx, e)}
                      maxLength={1}
                      inputMode="numeric"
                      autoComplete="one-time-code"
                    />
                  ))}
                </OTPGrid>
                {!/^\d{6}$/.test(otpArray.join('')) && (
                  <SmallNote>Enter all 6 digits</SmallNote>
                )}
                <SmallNote>
                  {resendIn > 0 ? `You can resend a new OTP in ${resendIn}s` : (
                    <span>
                      Didn’t get the code? <button type="button" onClick={handleResend} disabled={submitting} style={{ color: '#667eea', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700 }}>Resend OTP</button>
                    </span>
                  )}
                </SmallNote>
                {lockout && (
                  <ErrorText style={{ display: 'block', marginTop: '0.5rem' }}>{lockoutMsg}</ErrorText>
                )}
              </div>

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
                {submitting ? 'Resetting...' : 'Set New Password'}
              </Button>
            </Form>
          </>
        )}
      </Card>
    </Container>
  );
};

export default ForgotPassword;

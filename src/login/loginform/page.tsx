'use client';

import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import '../../styles/login.css'

// ---------------------------
// ZOD SCHEMA
// ---------------------------
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// ---------------------------
// PROPS INTERFACE
// ---------------------------
interface LoginFormProps {
  onSubmit: (data: LoginFormData) => Promise<void>;
  isLoading: boolean;
}

// ---------------------------
// LOGIN FORM COMPONENT
// ---------------------------
export default function LoginForm({ onSubmit, isLoading }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false },
  });

  const submitHandler: SubmitHandler<LoginFormData> = async (data) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="login-form">
      
      {/* EMAIL */}
      <div className="form-group">
        <label htmlFor="email" className="form-label">Email Address</label>
        <div className="input-wrapper">
          <span className="input-icon email-icon"></span>

          <input
            id="email"
            type="email"
            {...register('email')}
            className="form-input"
            placeholder="you@example.com"
          />
        </div>

        {errors.email && <p className="error-text">{errors.email.message}</p>}
      </div>

      {/* PASSWORD */}
      <div className="form-group">
        <label htmlFor="password" className="form-label">Password</label>

        <div className="input-wrapper">
          <span className="input-icon password-icon"></span>

          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            {...register('password')}
            className="form-input"
            placeholder="••••••••"
          />

          <button
            type="button"
            className="password-toggle-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        {errors.password && <p className="error-text">{errors.password.message}</p>}
      </div>

      {/* REMEMBER + FORGOT */}
      <div className="options-row">
        <label className="checkbox-wrapper">
          <input
            id="remember-me"
            type="checkbox"
            {...register('rememberMe')}
            className="checkbox-input"
          />
          <span className="checkbox-label">Remember me</span>
        </label>

        <a href="#" className="forgot-link">Forgot password?</a>
      </div>

      {/* SUBMIT BUTTON */}
      <button
        type="submit"
        disabled={isLoading}
        className={`submit-btn ${isLoading ? 'loading' : ''}`}
      >
        {isLoading ? 'Signing in...' : 'Sign in to account'}
      </button>
    </form>
  );
}

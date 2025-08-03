import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Building, GraduationCap } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const RegisterForm: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    university: '',
    company: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    let valid = true;

    if (!formData.firstName) {
      errors.firstName = 'First name is required';
      valid = false;
    }

    if (!formData.lastName) {
      errors.lastName = 'Last name is required';
      valid = false;
    }

    if (!formData.email) {
      errors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Invalid email address';
      valid = false;
    }

    if (!formData.password) {
      errors.password = 'Password is required';
      valid = false;
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
      valid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
      valid = false;
    }

    if (formData.role === 'student' && !formData.university) {
      errors.university = 'University is required for students';
      valid = false;
    }

    if (formData.role === 'employer' && !formData.company) {
      errors.company = 'Company name is required for employers';
      valid = false;
    }

    setFormErrors(errors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        const userData = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          role: formData.role as 'student' | 'employer',
          university: formData.role === 'student' ? formData.university : undefined,
          company: formData.role === 'employer' ? formData.company : undefined
        };
        
        await register(userData, formData.password);
        navigate('/dashboard');
      } catch (err) {
        // Error is handled by the useAuth hook
      }
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
          <div className="flex">
            <div>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          id="firstName"
          name="firstName"
          type="text"
          label="First name"
          value={formData.firstName}
          onChange={handleChange}
          error={formErrors.firstName}
          leftIcon={<User size={18} className="text-gray-500" />}
          fullWidth
        />
        
        <Input
          id="lastName"
          name="lastName"
          type="text"
          label="Last name"
          value={formData.lastName}
          onChange={handleChange}
          error={formErrors.lastName}
          leftIcon={<User size={18} className="text-gray-500" />}
          fullWidth
        />
      </div>
      
      <Input
        id="email"
        name="email"
        type="email"
        label="Email address"
        placeholder="your@email.com"
        value={formData.email}
        onChange={handleChange}
        error={formErrors.email}
        leftIcon={<Mail size={18} className="text-gray-500" />}
        fullWidth
      />
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          id="password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          error={formErrors.password}
          leftIcon={<Lock size={18} className="text-gray-500" />}
          rightIcon={
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
          fullWidth
        />
        
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type={showPassword ? 'text' : 'password'}
          label="Confirm password"
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={formErrors.confirmPassword}
          leftIcon={<Lock size={18} className="text-gray-500" />}
          fullWidth
        />
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          I am a:
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div 
            className={`
              border rounded-md p-3 flex items-center cursor-pointer transition
              ${formData.role === 'student' 
                ? 'border-primary ring-2 ring-primary bg-primary bg-opacity-5' 
                : 'border-gray-200 hover:border-primary'}
            `}
            onClick={() => setFormData(prev => ({ ...prev, role: 'student' }))}
          >
            <GraduationCap className={`mr-2 ${formData.role === 'student' ? 'text-primary' : 'text-gray-500'}`} size={20} />
            <label className="cursor-pointer flex items-center">
              <input
                type="radio"
                name="role"
                value="student"
                checked={formData.role === 'student'}
                onChange={handleChange}
                className="sr-only"
              />
              <span className={`font-medium ${formData.role === 'student' ? 'text-primary' : 'text-gray-700'}`}>Student</span>
            </label>
          </div>
          
          <div 
            className={`
              border rounded-md p-3 flex items-center cursor-pointer transition
              ${formData.role === 'employer' 
                ? 'border-primary ring-2 ring-primary bg-primary bg-opacity-5' 
                : 'border-gray-200 hover:border-primary'}
            `}
            onClick={() => setFormData(prev => ({ ...prev, role: 'employer' }))}
          >
            <Building className={`mr-2 ${formData.role === 'employer' ? 'text-primary' : 'text-gray-500'}`} size={20} />
            <label className="cursor-pointer flex items-center">
              <input
                type="radio"
                name="role"
                value="employer"
                checked={formData.role === 'employer'}
                onChange={handleChange}
                className="sr-only"
              />
              <span className={`font-medium ${formData.role === 'employer' ? 'text-primary' : 'text-gray-700'}`}>Employer</span>
            </label>
          </div>
        </div>
      </div>
      
      {formData.role === 'student' && (
        <Input
          id="university"
          name="university"
          type="text"
          label="University / College"
          placeholder="Enter your university name"
          value={formData.university}
          onChange={handleChange}
          error={formErrors.university}
          leftIcon={<GraduationCap size={18} className="text-gray-500" />}
          fullWidth
        />
      )}
      
      {formData.role === 'employer' && (
        <Input
          id="company"
          name="company"
          type="text"
          label="Company name"
          placeholder="Enter your company name"
          value={formData.company}
          onChange={handleChange}
          error={formErrors.company}
          leftIcon={<Building size={18} className="text-gray-500" />}
          fullWidth
        />
      )}
      
      <div className="flex items-center">
        <input
          id="terms"
          name="terms"
          type="checkbox"
          className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
          required
        />
        <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
          I agree to the{' '}
          <Link to="/terms" className="font-medium text-primary hover:text-primary-dark">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link to="/privacy" className="font-medium text-primary hover:text-primary-dark">
            Privacy Policy
          </Link>
        </label>
      </div>
      
      <Button
        type="submit"
        variant="primary"
        fullWidth
        isLoading={loading}
      >
        Create account
      </Button>
      
      <div className="text-center mt-4">
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary hover:text-primary-dark">
            Sign in
          </Link>
        </p>
      </div>
    </form>
  );
};

export default RegisterForm;
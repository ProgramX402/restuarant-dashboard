import React, { useState } from 'react';
import { Mail, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const ForgotPasswordPage = () => {
  const [formData, setFormData] = useState({
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Password reset email sent to:', formData.email);
      setIsSuccess(true);
      setEmailSent(true);
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      setErrors({ submit: 'Failed to send reset email. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleResendInstructions = () => {
    setEmailSent(false);
    setFormData({ email: '' });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Success Message */}
        {isSuccess && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-green-800 text-sm font-medium">
              Reset instructions sent to your email!
            </span>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-6 text-center">
            {/* Back Button */}
            <Link
              to="/"
              className="absolute left-6 top-6 text-white hover:text-gray-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            
            <h1 className="text-2xl font-bold text-black mb-1">
              {emailSent ? 'Check Your Email' : 'Reset Password'}
            </h1>
            <p className="text-primary-100 text-sm">
              {emailSent 
                ? 'We sent instructions to your email' 
                : 'Enter your email to reset your password'
              }
            </p>
          </div>

          {/* Form */}
          <div className="p-6">
            {!emailSent ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Instructions */}
                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Enter your email address and we'll send you instructions to reset your password.
                  </p>
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`block w-full pl-9 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                        errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="Enter your email"
                    />
                  </div>
                  {errors.email && (
                    <div className="flex items-center gap-1 mt-1 text-red-600 text-xs">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full bg-green-600 text-white py-2.5 px-4 rounded-lg font-semibold focus:ring-4 focus:ring-primary-200 transition-all duration-200 ${
                    isLoading ? 'opacity-75 cursor-not-allowed' : 'hover:bg-green-700 hover:shadow-lg'
                  }`}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending instructions...
                    </div>
                  ) : (
                    'Send Reset Instructions'
                  )}
                </button>

                {/* Submit Error */}
                {errors.submit && (
                  <div className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs">
                    <AlertCircle className="w-3 h-3 flex-shrink-0" />
                    {errors.submit}
                  </div>
                )}
              </form>
            ) : (
              /* Success State */
              <div className="text-center space-y-6">
                {/* Success Icon */}
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                </div>

                {/* Success Message */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Check your email
                  </h3>
                  <p className="text-sm text-gray-600">
                    We sent password reset instructions to<br />
                    <span className="font-medium text-gray-900">{formData.email}</span>
                  </p>
                </div>

                {/* Additional Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-left">
                  <p className="text-xs text-blue-800">
                    <strong>Didn't receive the email?</strong><br />
                    Check your spam folder or make sure you entered the correct email address.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Link
                    to="/verifycode"
                    state={{ email: formData.email }}
                    className="w-full bg-green-600 text-white py-2.5 px-4 rounded-lg font-semibold hover:bg-green-700 hover:shadow-lg transition-all duration-200 flex items-center justify-center"
                  >
                    Enter Verification Code
                  </Link>
                  
                  <button
                    onClick={handleResendInstructions}
                    className="w-full border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200"
                  >
                    Resend Instructions
                  </button>

                  <Link
                    to="/"
                    className="w-full border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200 flex items-center justify-center"
                  >
                    Back to Login
                  </Link>
                </div>
              </div>
            )}

            {/* Divider - Only show when not in success state */}
            {!emailSent && (
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-center text-sm text-gray-600">
                  Remember your password?{' '}
                  <Link
                    to="/"
                    className="text-green-600 hover:text-primary-700 font-semibold transition-colors"
                  >
                    Back to login
                  </Link>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            © 2024 Your Company. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
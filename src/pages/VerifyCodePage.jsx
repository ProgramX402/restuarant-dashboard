import React, { useState, useRef, useEffect } from 'react';
import { AlertCircle, CheckCircle, ArrowLeft, Clock } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const VerifyCodePage = () => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();

  // Get email from location state or use default
  const userEmail = location.state?.email || 'user@example.com';

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const validateForm = () => {
    const newErrors = {};

    // Check if all digits are filled
    if (code.some(digit => digit === '')) {
      newErrors.code = 'Please enter all 6 digits';
    }

    // Check if code is all numbers
    if (code.some(digit => isNaN(digit))) {
      newErrors.code = 'Code must contain only numbers';
    }

    // Check if time has expired
    if (timeLeft === 0) {
      newErrors.code = 'Verification code has expired';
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
      const verificationCode = code.join('');
      console.log('Verification successful for code:', verificationCode);
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/login', { 
          state: { message: 'Password reset successful! Please login with your new password.' }
        });
      }, 2000);
    } catch (error) {
      setErrors({ submit: 'Verification failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (index, value) => {
    // Only allow single digit numbers
    if (value.length <= 1 && !isNaN(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      // Clear errors when user starts typing
      if (errors.code) {
        setErrors(prev => ({
          ...prev,
          code: ''
        }));
      }

      // Auto-focus next input
      if (value !== '' && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace') {
      if (code[index] === '' && index > 0) {
        // Move to previous input if current is empty
        inputRefs.current[index - 1].focus();
      } else {
        // Clear current input
        const newCode = [...code];
        newCode[index] = '';
        setCode(newCode);
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const digits = pastedData.replace(/\D/g, '').split('').slice(0, 6);
    
    if (digits.length === 6) {
      const newCode = [...code];
      digits.forEach((digit, index) => {
        newCode[index] = digit;
      });
      setCode(newCode);
      inputRefs.current[5].focus();
    }
  };

  const handleResendCode = async () => {
    setIsLoading(true);
    
    // Simulate API call for resending code
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTimeLeft(300); // Reset timer to 5 minutes
      setCode(['', '', '', '', '', '']);
      setErrors({});
      console.log('New verification code sent');
      
      // Focus first input
      if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    } catch (error) {
      setErrors({ submit: 'Failed to resend code. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/forgot-password');
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  const allDigitsFilled = code.every(digit => digit !== '');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Success Message */}
        {isSuccess && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-green-800 text-sm font-medium">
              Verification successful! Redirecting...
            </span>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-6 text-center">
            {/* Back Button */}
            <button
              onClick={handleBack}
              className="absolute left-6 top-6 text-white hover:text-gray-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            
            <h1 className="text-2xl font-bold text-black mb-1">Verify Your Email</h1>
            <p className="text-primary-100 text-sm">
              Enter the 6-digit code sent to your email
            </p>
          </div>

          {/* Form */}
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Instructions */}
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">
                  We sent a verification code to<br />
                  <span className="font-medium text-gray-900">{userEmail}</span>
                </p>
                
                {/* Timer */}
                <div className="flex items-center justify-center gap-2 text-sm mb-4">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className={`font-medium ${timeLeft < 60 ? 'text-red-600' : 'text-gray-700'}`}>
                    {formatTime(timeLeft)}
                  </span>
                  {timeLeft === 0 && (
                    <span className="text-red-600 text-xs">(Expired)</span>
                  )}
                </div>
              </div>

              {/* Code Inputs */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
                  Verification Code
                </label>
                <div className="flex justify-center gap-2 mb-2">
                  {code.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={index === 0 ? handlePaste : undefined}
                      className={`w-12 h-12 text-center text-lg font-semibold border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                        errors.code ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      } ${allDigitsFilled ? 'border-green-300 bg-green-50' : ''}`}
                      autoFocus={index === 0}
                    />
                  ))}
                </div>
                {errors.code && (
                  <div className="flex items-center justify-center gap-1 mt-2 text-red-600 text-xs">
                    <AlertCircle className="w-3 h-3" />
                    {errors.code}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || timeLeft === 0}
                className={`w-full bg-green-600 text-white py-2.5 px-4 rounded-lg font-semibold focus:ring-4 focus:ring-primary-200 transition-all duration-200 ${
                  isLoading || timeLeft === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-green-700 hover:shadow-lg'
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Verifying...
                  </div>
                ) : (
                  'Verify Code'
                )}
              </button>

              {/* Submit Error */}
              {errors.submit && (
                <div className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs">
                  <AlertCircle className="w-3 h-3 flex-shrink-0" />
                  {errors.submit}
                </div>
              )}

              {/* Resend Code */}
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Didn't receive the code?{' '}
                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={isLoading || timeLeft > 240} // Prevent resend within last minute
                    className={`text-green-600 font-semibold transition-colors ${
                      isLoading || timeLeft > 240 ? 'opacity-50 cursor-not-allowed' : 'hover:text-primary-700'
                    }`}
                  >
                    {isLoading ? 'Sending...' : 'Resend Code'}
                  </button>
                </p>
                {timeLeft > 240 && (
                  <p className="text-xs text-gray-500 mt-1">
                    Resend available in {formatTime(timeLeft - 240)}
                  </p>
                )}
              </div>
            </form>

            {/* Divider */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <p className="text-center text-sm text-gray-600">
                Need help?{' '}
                <button
                  onClick={handleBackToLogin}
                  className="text-green-600 hover:text-primary-700 font-semibold transition-colors"
                >
                  Contact support
                </button>
              </p>
            </div>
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

export default VerifyCodePage;
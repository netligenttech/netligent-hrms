
import { ClerkProvider } from '@clerk/clerk-react';
import React from 'react';

// TODO: Replace with your actual Clerk publishable key
const CLERK_PUBLISHABLE_KEY = `pk_test_cGlja2VkLWRvZS0xOS5jbGVyay5hY2NvdW50cy5kZXYk`;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ClerkProvider 
    publishableKey={CLERK_PUBLISHABLE_KEY}
    // Add error handling for connection issues
    onError={(error) => {
      console.error('Clerk error:', error);
      if (error.message.includes('ERR_CONNECTION_CLOSED')) {
        console.error('Network connection issue detected. Please check your internet connection and try again.');
      }
    }}
  >
    {children}
  </ClerkProvider>
);

export default AuthProvider;

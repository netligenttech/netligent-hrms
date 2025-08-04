
import { ClerkProvider } from '@clerk/clerk-react';
import React from 'react';

// TODO: Replace with your actual Clerk publishable key
const CLERK_PUBLISHABLE_KEY = `pk_test_YOUR_KEY`;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
    {children}
  </ClerkProvider>
);

export default AuthProvider;

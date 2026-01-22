import { create } from 'zustand';

interface AuthState {
  isOnboarded: boolean;
  phoneNumber: string;
  verificationCode: string;
  isVerifying: boolean;
  
  setOnboarded: (value: boolean) => void;
  setPhoneNumber: (phone: string) => void;
  setVerificationCode: (code: string) => void;
  setIsVerifying: (value: boolean) => void;
  sendVerificationCode: (phone: string) => Promise<boolean>;
  verifyCode: (code: string) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isOnboarded: false,
  phoneNumber: '',
  verificationCode: '',
  isVerifying: false,
  
  setOnboarded: (value) => set({ isOnboarded: value }),
  setPhoneNumber: (phone) => set({ phoneNumber: phone }),
  setVerificationCode: (code) => set({ verificationCode: code }),
  setIsVerifying: (value) => set({ isVerifying: value }),
  
  sendVerificationCode: async (phone) => {
    set({ isVerifying: true, phoneNumber: phone });
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({ isVerifying: false });
    return true;
  },
  
  verifyCode: async (code) => {
    set({ isVerifying: true, verificationCode: code });
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({ isVerifying: false });
    // Any 6-digit code works for demo
    return code.length === 6;
  },
}));
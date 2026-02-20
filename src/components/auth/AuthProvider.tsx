import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { toast } from "sonner";
import { 
  AuthState, 
  User, 
  Tenant, 
  AuthSession, 
  SignInData, 
  SignUpData, 
  UserRole,
  OTPVerificationData,
  PasswordResetData,
  MFAVerificationData
} from '../../types/auth';
import { apiRequest } from '../../lib/api/client';
import { getAuthToken } from '../../lib/api/config';
import socketService from '../../services/socketService';

// Initial state
const initialState: AuthState = {
  user: null,
  tenant: null,
  session: null,
  isAuthenticated: false,
  isLoading: false,
  isRefreshing: false,
  error: null,
  lastActivity: undefined,
  requiresMFA: false,
  mfaUser: undefined,
  mfaMethod: undefined,
};

// Action types
type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_REFRESHING'; payload: boolean }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; tenant: Tenant | null; session: AuthSession } }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'UPDATE_TENANT'; payload: Partial<Tenant> }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'UPDATE_LAST_ACTIVITY' }
  | { type: 'CLEAR_ERROR' }
  | { type: 'REQUIRE_MFA'; payload: { user: Partial<User>; method?: 'sms' | 'email' | 'auth_app' } }
  | { type: 'CLEAR_MFA' };

// Reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_REFRESHING':
      return { ...state, isRefreshing: action.payload };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        tenant: action.payload.tenant,
        session: action.payload.session,
        isAuthenticated: true,
        isLoading: false,
        isRefreshing: false,
        error: null,
        lastActivity: new Date().toISOString(),
      };
    case 'LOGOUT':
      return {
        ...initialState,
        isLoading: false,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };
    case 'UPDATE_TENANT':
      return {
        ...state,
        tenant: state.tenant ? { ...state.tenant, ...action.payload } : null,
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false, isRefreshing: false };
    case 'UPDATE_LAST_ACTIVITY':
      return { ...state, lastActivity: new Date().toISOString() };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'REQUIRE_MFA':
      return { 
        ...state, 
        requiresMFA: true, 
        mfaUser: action.payload.user,
        mfaMethod: action.payload.method,
        isLoading: false,
        error: null
      };
    case 'CLEAR_MFA':
      return { 
        ...state, 
        requiresMFA: false, 
        mfaUser: undefined,
        mfaMethod: undefined
      };
    default:
      return state;
  }
}

// Context type
interface AuthContextType extends AuthState {
  // Authentication methods
  signIn: (data: SignInData) => Promise<void>;
  signUp: (data: SignUpData) => Promise<void>;
  signOut: () => Promise<void>;
  refreshToken: () => Promise<void>;
  
  // OTP and verification
  sendOTP: (type: 'email' | 'sms', userId?: string) => Promise<void>;
  verifyOTP: (data: OTPVerificationData) => Promise<void>;
  
  // MFA verification
  verifyMFA: (data: MFAVerificationData) => Promise<void>;
  clearMFA: () => void;
  
  // Password management
  requestPasswordReset: (emailOrPhone: string) => Promise<void>;
  resetPassword: (data: PasswordResetData) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  
  // User management
  updateProfile: (updates: Partial<User>) => Promise<void>;
  updateTenant: (updates: Partial<Tenant>) => Promise<void>;
  
  // Utility methods
  clearError: () => void;
  checkAuthStatus: () => void;
  hasPermission: (module: string, action: string) => boolean;
  canAccess: (requiredRole: UserRole | UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState);

 const signIn = async (data: SignInData) => {
  try {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });

    const payload = {
      emailOrPhone: data.emailOrPhone,
      password: data.password,
      rememberMe: data.rememberMe ?? true,
      role: data.role,
    };

    const raw = await apiRequest<any>("/auth/signin", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    console.log("🔹 Sign-in Response:", raw);

    // Determine success
    const success =
      typeof raw.success === "boolean"
        ? raw.success
        : !!raw.user && !!raw.accessToken;

    if (!success) {
      const message =
        raw?.message ??
        raw?.error?.message ??
        "Unable to sign in. Please check your credentials.";
      console.error("❌ Sign-in failed:", message);
      throw new Error(message);
    }

    const apiUser = raw.data?.user ?? raw.user;
    const accessToken = raw.data?.accessToken ?? raw.accessToken;
    const refreshToken = raw.data?.refreshToken ?? raw.refreshToken;

    const normalizeRole = (role?: string): UserRole => {
      if (!role) return "patient";
    
      return role
        .toLowerCase()
        .replace(/_/g, "-") as UserRole;
    };
    

    // Map API user to frontend User type
    const user: User = {
      id: apiUser.id,
      email: apiUser.email,
      phone: apiUser.phone
        ? {
            countryCode: apiUser.phone.countryCode || "+234",
            network: apiUser.phone.network || "mtn",
            number: apiUser.phone.number || apiUser.phone,
          }
        : undefined,
      fullName: apiUser.fullName || `${apiUser.firstName || ""} ${apiUser.lastName || ""}`.trim(),
      role: normalizeRole(apiUser.role) || normalizeRole(data.role) || "patient",
      tenantId: apiUser.tenantId,
      isActive: apiUser.isActive ?? true,
      isVerified: apiUser.isVerified ?? true,
      emailVerified: apiUser.emailVerified ?? true,
      phoneVerified: apiUser.phoneVerified ?? false,
      twoFactorEnabled: apiUser.twoFactorEnabled ?? false,
      timezone: apiUser.timezone || "Africa/Lagos",
      language: apiUser.language || "en",
      createdAt: apiUser.createdAt,
      updatedAt: apiUser.updatedAt,
      profilePicture: apiUser.profilePicture || apiUser.avatar || null,
    };

    // Decide storage based on rememberMe
    const storage = data.rememberMe ? localStorage : sessionStorage;

    // Store user and session
    storage.setItem("auth-user", JSON.stringify(user));

    if (accessToken) {
      const session: AuthSession = {
        accessToken,
        refreshToken: refreshToken ?? null,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        userId: user.id,
        tenantId: user.tenantId,
      };

      storage.setItem("auth-session", JSON.stringify(session));
      storage.setItem("accessToken", accessToken);
      if (refreshToken) {
        storage.setItem("refreshToken", refreshToken);
      }

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: { user, tenant: null, session },
      });

      // Initialize socket connection after successful login
      try {
        socketService.connect(accessToken);
        console.log("✅ Socket connection initiated after login");
      } catch (socketError) {
        console.error("⚠️ Failed to connect socket:", socketError);
        // Don't fail login if socket connection fails
      }

      toast.success(`Sign in successful! Redirecting to ${user.role} portal...`);
    } else {
      throw new Error("No access token received");
    }
  } catch (error: any) {
    const message = error?.message ?? "Sign in failed";
    dispatch({ type: "SET_ERROR", payload: message });
    toast.error(`Sign in failed: ${message}`);
    throw error;
  }
};


  const signUp = async (data: SignUpData) => {
    try {
      console.log("🚀 signUp called with data:", data);
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });

      // Validate password confirmation
      if (data.password !== data.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      // Split fullName into firstName and lastName if needed
      const nameParts = data.fullName.trim().split(/\s+/);
      const firstName = nameParts[0] || data.fullName;
      const lastName = nameParts.slice(1).join(' ') || nameParts[0];

      const payload = {
        firstName,
        lastName,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        phone: data.phone,
        role: data.role.toUpperCase(), // Backend expects uppercase role (PROVIDER, PATIENT, etc)
        ...data.additionalData, // Include any additional provider-specific data
      };

      console.log("📤 Sending signup request with payload:", payload);

      const raw = await apiRequest<any>("/auth/signup", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      console.log("✅ Sign-up Response received:", raw);

      // Support both wrapped and unwrapped response shapes
      const success =
        typeof raw.success === "boolean"
          ? raw.success
          : !!raw.user || !!raw.data?.user;

      if (!success) {
        const message =
          raw?.message ??
          raw?.error?.message ??
          "Unable to sign up. Please try again.";
        throw new Error(message);
      }

      const apiUser = raw.data?.user ?? raw.user;
      const accessToken = raw.data?.accessToken ?? raw.accessToken;
      const refreshToken = raw.data?.refreshToken ?? raw.refreshToken;
      
      // Map API user to frontend User type
      const user: User = {
        id: apiUser.id,
        email: apiUser.email,
        phone: apiUser.phone ? {
          countryCode: apiUser.phone.countryCode || '+234',
          network: apiUser.phone.network || 'mtn',
          number: apiUser.phone.number || apiUser.phone
        } : undefined,
        fullName: apiUser.fullName || `${apiUser.firstName || ''} ${apiUser.lastName || ''}`.trim(),
        role: apiUser.role?.toLowerCase() || data.role,
        tenantId: apiUser.tenantId,
        isActive: apiUser.isActive ?? true,
        isVerified: apiUser.isVerified ?? false,
        emailVerified: apiUser.emailVerified ?? false,
        phoneVerified: apiUser.phoneVerified ?? false,
        twoFactorEnabled: apiUser.twoFactorEnabled ?? false,
        timezone: apiUser.timezone || 'Africa/Lagos',
        language: apiUser.language || 'en',
        createdAt: apiUser.createdAt || new Date().toISOString(),
        updatedAt: apiUser.updatedAt || new Date().toISOString(),
      };

      // Check if user is not verified (backend sends OTP, doesn't return tokens)
      if (!user.isVerified || !accessToken) {
        // User needs to verify email with OTP
      dispatch({ 
        type: 'REQUIRE_MFA', 
        payload: { 
            user,
            method: 'email' // OTP sent to email
        } 
      });
        toast.success('Account created! Please check your email for the OTP verification code.');
        dispatch({ type: 'SET_LOADING', payload: false });
        return;
      }

      // If user is already verified and we have tokens, log them in
      if (accessToken) {
        const session: AuthSession = {
          accessToken,
          refreshToken: refreshToken ?? null,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          userId: user.id,
          tenantId: user.tenantId,
        };
        
        localStorage.setItem('auth-user', JSON.stringify(user));
        localStorage.setItem('auth-session', JSON.stringify(session));
        localStorage.setItem('accessToken', accessToken);
        if (refreshToken) {
          localStorage.setItem('refreshToken', refreshToken);
        }

        dispatch({ 
          type: 'LOGIN_SUCCESS', 
          payload: { 
            user, 
            tenant: null, 
            session 
          } 
        });
        
        toast.success('Account created successfully! Welcome to VardMD.');
      } else {
        // No tokens and user claims to be verified - require OTP verification
        dispatch({ 
          type: 'REQUIRE_MFA', 
          payload: { 
            user,
            method: 'email'
          } 
        });
        toast.success('Please verify your email address to continue.');
      }
    } catch (error: any) {
      const message = error?.message ?? 'Sign up failed';
      dispatch({ type: 'SET_ERROR', payload: message });
      toast.error(`Sign up failed: ${message}`);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      // Disconnect socket
      try {
        socketService.disconnect();
        console.log('✅ Socket disconnected on logout');
      } catch (socketError) {
        console.error('⚠️ Failed to disconnect socket:', socketError);
      }
      
      // Clear local storage
      localStorage.removeItem('auth-user');
      localStorage.removeItem('auth-session');
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');

      dispatch({ type: 'LOGOUT' });
      toast.success('Signed out successfully');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Sign out failed';
      dispatch({ type: 'SET_ERROR', payload: message });
    }
  };

  const refreshToken = async () => {
    try {
      dispatch({ type: 'SET_REFRESHING', payload: true });
      
      const storedSession = localStorage.getItem('auth-session');
      if (!storedSession) {
        throw new Error('No session found');
      }

      // Simulate refresh API call
      await new Promise(resolve => setTimeout(resolve, 500));

      // Update session expiry
      const session: AuthSession = JSON.parse(storedSession);
      session.expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      
      localStorage.setItem('auth-session', JSON.stringify(session));
      
      dispatch({ type: 'SET_REFRESHING', payload: false });
    } catch (error) {
      dispatch({ type: 'LOGOUT' });
    }
  };

  const sendOTP = async (type: 'email' | 'sms', userId?: string) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`OTP sent to your ${type === 'email' ? 'email' : 'phone'}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to send OTP';
      toast.error(message);
    }
  };

  const verifyOTP = async (data: OTPVerificationData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (state.user) {
        const updates = data.type === 'email' 
          ? { emailVerified: true } 
          : { phoneVerified: true };
        
        dispatch({ type: 'UPDATE_USER', payload: updates });
        toast.success(`${data.type === 'email' ? 'Email' : 'Phone'} verified successfully`);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'OTP verification failed';
      toast.error(message);
    }
  };

  const requestPasswordReset = async (email: string) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });
      
      await apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      
      toast.success('Password reset instructions sent to your email');
    } catch (error: any) {
      const message = error?.message ?? 'Failed to send reset instructions';
      dispatch({ type: 'SET_ERROR', payload: message });
      toast.error(message);
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const resetPassword = async (data: PasswordResetData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });

      const url = `/auth/reset-password?token=${data.token}`;
      await apiRequest(url, {
        method: "POST",
        body: JSON.stringify({ 
          password: data.password,
          confirmPassword: data.confirmPassword
        }),
      });

      toast.success('Password reset successfully. You can now sign in.');
    } catch (error: any) {
      const message = error?.message ?? 'Password reset failed';
      dispatch({ type: 'SET_ERROR', payload: message });
      toast.error(message);
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (state.user) {
        dispatch({ 
          type: 'UPDATE_USER', 
          payload: { lastPasswordChange: new Date().toISOString() } 
        });
      }
      
      toast.success('Password changed successfully');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Password change failed';
      toast.error(message);
    }
  };

  const verifyMFA = async (data: MFAVerificationData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });

      if (!state.mfaUser?.email) {
        throw new Error('No email found for verification');
      }

      // Call backend to verify OTP
      const payload = {
        email: state.mfaUser.email,
        otp: data.code,
      };

      const raw = await apiRequest<any>("/auth/verify-email", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      console.log("🔹 OTP Verification Response:", raw);
      
      // Check if verification was successful
      const success = typeof raw.success === "boolean" ? raw.success : !!raw.accessToken || !!raw.data?.accessToken;

      if (!success) {
        const message = raw?.message ?? raw?.error?.message ?? "Invalid OTP code";
        throw new Error(message);
      }

      // Extract tokens from response
      const accessToken = raw.data?.accessToken ?? raw.accessToken;
      const refreshToken = raw.data?.refreshToken ?? raw.refreshToken;
      const apiUser = raw.data?.user ?? raw.user;

      if (!accessToken) {
        throw new Error('No access token received after verification');
      }

      // Update user with verified status
      const user = {
        ...state.mfaUser,
        isVerified: true,
        emailVerified: true,
        ...(apiUser && {
          id: apiUser.id,
          tenantId: apiUser.tenantId,
        })
      } as User;

          const session: AuthSession = {
        accessToken,
        refreshToken: refreshToken ?? null,
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        userId: user.id!,
            tenantId: user.tenantId,
          };

          // Store in localStorage
          localStorage.setItem('auth-user', JSON.stringify(user));
          localStorage.setItem('auth-session', JSON.stringify(session));
      localStorage.setItem('accessToken', accessToken);
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
      }

          dispatch({ 
            type: 'LOGIN_SUCCESS', 
            payload: { 
              user, 
              tenant: null, 
              session 
            } 
          });
          
          dispatch({ type: 'CLEAR_MFA' });
      toast.success(`Email verified successfully! Redirecting to ${user.role} portal...`);
    } catch (error: any) {
      const message = error?.message ?? 'OTP verification failed';
      dispatch({ type: 'SET_ERROR', payload: message });
      toast.error(message);
      throw error;
    }
  };

  const clearMFA = () => {
    dispatch({ type: 'CLEAR_MFA' });
  };

  const updateProfile = async (updates: Partial<User>) => {
    try {
      dispatch({ type: 'UPDATE_USER', payload: updates });
      
      // Update localStorage
      if (state.user) {
        const updatedUser = { ...state.user, ...updates };
        localStorage.setItem('auth-user', JSON.stringify(updatedUser));
      }
      
      toast.success('Profile updated successfully');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Profile update failed';
      toast.error(message);
    }
  };

  const updateTenant = async (updates: Partial<Tenant>) => {
    try {
      dispatch({ type: 'UPDATE_TENANT', payload: updates });
      toast.success('Organization settings updated');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Update failed';
      toast.error(message);
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };


const checkAuthStatus = () => {
  (async () => {
    try {
      // Try to get token from localStorage first, then sessionStorage
      let storedSession = localStorage.getItem("auth-session");
      let storedUser = localStorage.getItem("auth-user");

      if (!storedSession || !storedUser) {
        storedSession = sessionStorage.getItem("auth-session") ?? null;
        storedUser = sessionStorage.getItem("auth-user") ?? null;
      }

      if (!storedSession || !storedUser) {
        // No session found: clear stale data
        localStorage.removeItem("auth-user");
        localStorage.removeItem("auth-session");
        sessionStorage.removeItem("auth-user");
        sessionStorage.removeItem("auth-session");
        dispatch({ type: "SET_LOADING", payload: false });
        return;
      }

      let session: AuthSession | null = null;
      let user: User | null = null;

      try {
        session = JSON.parse(storedSession);
      } catch {
        console.error("Failed to parse storedSession:", storedSession);
      }

      try {
        user = JSON.parse(storedUser);
      } catch {
        console.error("Failed to parse storedUser:", storedUser);
      }

      if (!session || !user || new Date(session.expiresAt) < new Date()) {
        // Expired or invalid session
        localStorage.removeItem("auth-user");
        localStorage.removeItem("auth-session");
        sessionStorage.removeItem("auth-user");
        sessionStorage.removeItem("auth-session");
        dispatch({ type: "SET_LOADING", payload: false });
        return;
      }

      // ✅ Merge uploaded files into user and normalize role to lowercase
      const updatedUser = {
        ...user,
        role: user.role ? String(user.role).toLowerCase() : "patient", // Normalize role to lowercase (PROVIDER -> provider)
        profilePicture:
          user.profilePicture || localStorage.getItem("uploadedProfilePicture") || null,
        licenseDocument:
          user.licenseDocument || localStorage.getItem("uploadedLicenseDocument") || null,
      };

      // Save back to the same storage (local or session)
      if (localStorage.getItem("auth-session")) {
        localStorage.setItem("auth-user", JSON.stringify(updatedUser));
        localStorage.setItem("auth-session", JSON.stringify(session));
      } else {
        sessionStorage.setItem("auth-user", JSON.stringify(updatedUser));
        sessionStorage.setItem("auth-session", JSON.stringify(session));
      }

      // Dispatch login success
      dispatch({
        type: "LOGIN_SUCCESS",
        payload: { user: updatedUser, tenant: null, session },
      });

      // Connect socket if needed
      try {
        socketService.connect(session.accessToken);
        console.log("✅ Socket connected after auth check");
      } catch (socketError) {
        console.error("⚠️ Socket connection failed after auth check:", socketError);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      localStorage.removeItem("auth-user");
      localStorage.removeItem("auth-session");
      sessionStorage.removeItem("auth-user");
      sessionStorage.removeItem("auth-session");
      dispatch({ type: "SET_LOADING", payload: false });
    }
  })();
};


  const hasPermission = (module: string, action: string): boolean => {
    if (!state.user?.permissions) return false;
    
    const permission = state.user.permissions.find(p => p.module === module);
    return permission ? permission.actions.includes(action as any) : false;
  };

  const canAccess = (requiredRole: UserRole | UserRole[]): boolean => {
    if (!state.user) return false;
    
    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    return roles.includes(state.user.role);
  };

  // Check auth status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Auto-refresh token
  useEffect(() => {
    if (!state.session) return;

    const refreshInterval = setInterval(() => {
      const expiryTime = new Date(state.session!.expiresAt).getTime();
      const now = new Date().getTime();
      const timeUntilExpiry = expiryTime - now;
      
      // Refresh if token expires in less than 5 minutes
      if (timeUntilExpiry < 5 * 60 * 1000) {
        refreshToken();
      }
    }, 60 * 1000); // Check every minute

    return () => clearInterval(refreshInterval);
  }, [state.session]);

  const value: AuthContextType = {
    ...state,
    signIn,
    signUp,
    signOut,
    refreshToken,
    sendOTP,
    verifyOTP,
    verifyMFA,
    clearMFA,
    requestPasswordReset,
    resetPassword,
    changePassword,
    updateProfile,
    updateTenant,
    clearError,
    checkAuthStatus,
    hasPermission,
    canAccess,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
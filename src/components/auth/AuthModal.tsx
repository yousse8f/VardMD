import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '../ui/dialog';
import { VisuallyHidden } from '../ui/visually-hidden';
import { SignInForm } from './SignInForm';
import { SignUpForm } from './SignUpForm';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { AuthMode } from '../../types/auth';

export type AuthView = 'signin' | 'signup' | 'forgot-password';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: AuthView;
  onSuccess?: () => void;
}

export function AuthModal({ 
  isOpen, 
  onClose, 
  initialMode = 'signin',
  onSuccess 
}: AuthModalProps) {
  const [currentView, setCurrentView] = useState<AuthView>(initialMode);

  const handleToggleMode = () => {
    setCurrentView(prev => prev === 'signin' ? 'signup' : 'signin');
  };

  const handleForgotPassword = () => {
    setCurrentView('forgot-password');
  };

  const handleBackToSignIn = () => {
    setCurrentView('signin');
  };

  const handleClose = () => {
    setCurrentView(initialMode);
    onClose();
  };

  const handleSuccess = () => {
    onSuccess?.();
    handleClose();
  };

  // Listen for successful authentication
  React.useEffect(() => {
    // This could be enhanced to listen to auth state changes
    // For now, we'll rely on individual form success handling
  }, []);

  const getDialogTitleAndDescription = () => {
    switch (currentView) {
      case 'signin':
        return {
          title: 'Sign In to MediCare Nigeria',
          description: 'Enter your credentials to access your healthcare platform account'
        };
      case 'signup':
        return {
          title: 'Create MediCare Nigeria Account',
          description: 'Join our comprehensive Nigerian healthcare platform'
        };
      case 'forgot-password':
        return {
          title: 'Reset Your Password',
          description: 'Enter your email or phone number to receive password reset instructions'
        };
      default:
        return {
          title: 'MediCare Nigeria Authentication',
          description: 'Access your healthcare platform account'
        };
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'signin':
        return (
          <SignInForm
            onToggleMode={handleToggleMode}
            onForgotPassword={handleForgotPassword}
          />
        );
      case 'signup':
        return (
          <SignUpForm
            onToggleMode={handleToggleMode}
          />
        );
      case 'forgot-password':
        return (
          <ForgotPasswordForm
            onBackToSignIn={handleBackToSignIn}
          />
        );
      default:
        return null;
    }
  };

  const { title, description } = getDialogTitleAndDescription();

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
        <VisuallyHidden>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </VisuallyHidden>
        <div className="max-h-[90vh] overflow-y-auto">
          {renderContent()}
        </div>
      </DialogContent>
    </Dialog>
  );
}
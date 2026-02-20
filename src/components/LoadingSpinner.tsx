
import { Loader2, Heart } from "lucide-react";
import { cn } from "./ui/utils";

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'primary' | 'white';
  withText?: boolean;
  text?: string;
  className?: string;
}

export function LoadingSpinner({ 
  size = 'md', 
  variant = 'default', 
  withText = false,
  text = 'Loading...',
  className 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    xl: 'h-12 w-12'
  };

  const variantClasses = {
    default: 'text-gray-400',
    primary: 'text-primary',
    white: 'text-white'
  };

  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <Loader2 
        className={cn(
          "animate-spin",
          sizeClasses[size],
          variantClasses[variant]
        )} 
      />
      {withText && (
        <span className={cn(
          "text-sm",
          variantClasses[variant]
        )}>
          {text}
        </span>
      )}
    </div>
  );
}

interface PageLoadingProps {
  message?: string;
}

export function PageLoading({ message = "Loading your healthcare dashboard..." }: PageLoadingProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-primary rounded-lg p-3">
            <Heart className="h-8 w-8 text-white animate-pulse" />
          </div>
        </div>
        <LoadingSpinner size="lg" variant="primary" />
        <p className="text-gray-600 mt-4 max-w-sm">{message}</p>
      </div>
    </div>
  );
}

interface InlineLoadingProps {
  size?: 'sm' | 'md';
  text?: string;
}

export function InlineLoading({ size = 'sm', text = "Loading..." }: InlineLoadingProps) {
  return (
    <div className="flex items-center justify-center py-4">
      <LoadingSpinner size={size} withText text={text} />
    </div>
  );
}

interface ButtonLoadingProps {
  isLoading: boolean;
  children: React.ReactNode;
  loadingText?: string;
}

export function ButtonLoading({ isLoading, children, loadingText = "Loading..." }: ButtonLoadingProps) {
  if (isLoading) {
    return (
      <>
        <Loader2 className="h-4 w-4 animate-spin mr-2" />
        {loadingText}
      </>
    );
  }
  
  return <>{children}</>;
}
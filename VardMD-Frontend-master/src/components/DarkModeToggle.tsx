import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface DarkModeToggleProps {
  variant?: 'default' | 'icon-only';
  size?: 'sm' | 'md' | 'lg';
  showTooltip?: boolean;
}

export function DarkModeToggle({ 
  variant = 'icon-only', 
  size = 'md',
  showTooltip = true 
}: DarkModeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const getButtonSize = () => {
    switch (size) {
      case 'sm':
        return 'h-8 w-8';
      case 'lg':
        return 'h-12 w-12';
      default:
        return 'h-10 w-10';
    }
  };

  const getIconSize = () => {
    switch (size) {
      case 'sm':
        return 16;
      case 'lg':
        return 24;
      default:
        return 18;
    }
  };

  const toggleButton = (
    <Button
      variant="ghost"
      size={variant === 'icon-only' ? 'icon' : 'default'}
      onClick={toggleTheme}
      className={`
        relative transition-all duration-300 ease-in-out
        ${variant === 'icon-only' ? getButtonSize() : 'px-4 py-2'}
        hover:bg-accent hover:text-accent-foreground
        focus:ring-2 focus:ring-primary focus:ring-offset-2
        ${isDark ? 'text-yellow-400 hover:text-yellow-300' : 'text-slate-600 hover:text-slate-800'}
      `}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <div className="relative">
        {/* Sun Icon */}
        <Sun
          size={getIconSize()}
          className={`
            absolute transition-all duration-300 ease-in-out
            ${isDark 
              ? 'opacity-0 rotate-90 scale-0' 
              : 'opacity-100 rotate-0 scale-100'
            }
          `}
        />
        
        {/* Moon Icon */}
        <Moon
          size={getIconSize()}
          className={`
            transition-all duration-300 ease-in-out
            ${isDark 
              ? 'opacity-100 rotate-0 scale-100' 
              : 'opacity-0 -rotate-90 scale-0'
            }
          `}
        />
      </div>
      
      {variant === 'default' && (
        <span className="ml-2 text-sm font-medium">
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </span>
      )}
    </Button>
  );

  if (!showTooltip || variant === 'default') {
    return toggleButton;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          {toggleButton}
        </TooltipTrigger>
        <TooltipContent side="bottom" className="text-sm">
          <p>
            Switch to {isDark ? 'light' : 'dark'} mode
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

// Animated toggle switch variant
export function DarkModeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="flex items-center space-x-3">
      <Sun size={16} className={`transition-colors ${!isDark ? 'text-yellow-500' : 'text-muted-foreground'}`} />
      
      <button
        onClick={toggleTheme}
        className={`
          relative inline-flex h-6 w-11 items-center rounded-full transition-colors
          focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
          ${isDark ? 'bg-primary' : 'bg-muted'}
        `}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <span
          className={`
            inline-block h-4 w-4 transform rounded-full bg-white transition-transform
            ${isDark ? 'translate-x-6' : 'translate-x-1'}
          `}
        />
      </button>
      
      <Moon size={16} className={`transition-colors ${isDark ? 'text-blue-400' : 'text-muted-foreground'}`} />
    </div>
  );
}
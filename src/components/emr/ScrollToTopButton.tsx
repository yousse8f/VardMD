import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { ArrowUp } from "lucide-react";
import { cn } from "../ui/utils";

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Get the main scrollable container
      const scrollableElement = document.querySelector('.overflow-y-auto');
      if (scrollableElement) {
        setIsVisible(scrollableElement.scrollTop > 300);
      } else {
        setIsVisible(window.pageYOffset > 300);
      }
    };

    const scrollableElement = document.querySelector('.overflow-y-auto');
    if (scrollableElement) {
      scrollableElement.addEventListener('scroll', toggleVisibility);
    } else {
      window.addEventListener('scroll', toggleVisibility);
    }

    return () => {
      if (scrollableElement) {
        scrollableElement.removeEventListener('scroll', toggleVisibility);
      } else {
        window.removeEventListener('scroll', toggleVisibility);
      }
    };
  }, []);

  const scrollToTop = () => {
    const scrollableElement = document.querySelector('.overflow-y-auto');
    if (scrollableElement) {
      scrollableElement.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <Button
      onClick={scrollToTop}
      className={cn(
        "fixed bottom-8 right-8 rounded-full h-12 w-12 shadow-lg z-50 transition-all duration-300",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      )}
      size="icon"
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-5 w-5" />
    </Button>
  );
}

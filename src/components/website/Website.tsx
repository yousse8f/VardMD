import React, { useState } from "react";
import { ErrorBoundary } from "../ErrorBoundary";
import { AuthModal, AuthView } from "../auth/AuthModal";
import { useAuth } from "../auth/AuthProvider";
import { AboutPage } from "./AboutPage";
import { ContactPage } from "./ContactPage";
import { Footer } from "./Footer";
import { LandingPage } from "./LandingPage";
import { PricingPage } from "./PricingPage";
import { ProductsPage } from "./ProductsPage";
import { WebsiteNavigation } from "./WebsiteNavigation";
import { ProductCompliance } from "./products/ProductCompliance";
import { ProductEMR } from "./products/ProductEMR";
import { ProductLabs } from "./products/ProductLabs";
import { ProductPharmacy } from "./products/ProductPharmacy";
import { ProductPlaces } from "./products/ProductPlaces";
import { ProductTelemedicine } from "./products/ProductTelemedicine";

interface WebsiteProps {
  onLoginToApp: () => void;
}

export function Website({ onLoginToApp }: WebsiteProps) {
  const { isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState("home");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthView>("signin");

  // Redirect to app if user is authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      onLoginToApp();
    }
  }, [isAuthenticated, onLoginToApp]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGetStarted = () => {
    onLoginToApp(); // Navigate to the auth router for portal selection
  };

  const handleBookDemo = () => {
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewPricing = () => {
    setCurrentPage("pricing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShowAuth = (mode: AuthView = "signin") => {
    onLoginToApp(); // Navigate to the auth router
  };

  const handleCloseAuth = () => {
    setShowAuthModal(false);
  };

  const handleAuthSuccess = () => {
    // This will be handled by the useEffect above
    setShowAuthModal(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <LandingPage
            onGetStarted={handleGetStarted}
            onBookDemo={handleBookDemo}
            onViewPricing={handleViewPricing}
            onSignUp={onLoginToApp}
          />
        );
      case "about":
        return <AboutPage onGetStarted={onLoginToApp} />;
      case "pricing":
        return (
          <PricingPage
            onGetStarted={onLoginToApp}
            onBookDemo={handleBookDemo}
          />
        );
      case "products":
        return (
          <ProductsPage
            onGetStarted={onLoginToApp}
            onRequestDemo={handleBookDemo}
          />
        );
      case "telemedicine":
      case "telemedicine-platform":
        return (
          <ProductTelemedicine onBack={() => handleNavigate("products")} />
        );
      case "emr":
      case "emr-system":
        return <ProductEMR onBack={() => handleNavigate("products")} />;
      case "pharmacy":
        return <ProductPharmacy onBack={() => handleNavigate("products")} />;
      case "labs":
        return <ProductLabs onBack={() => handleNavigate("products")} />;
      case "places":
        return <ProductPlaces onBack={() => handleNavigate("products")} />;
      case "compliance":
      case "compliance-tools":
        return <ProductCompliance onBack={() => handleNavigate("products")} />;
      case "contact":
        return <ContactPage />;
      default:
        return (
          <LandingPage
            onGetStarted={handleGetStarted}
            onBookDemo={handleBookDemo}
            onViewPricing={handleViewPricing}
            onSignUp={onLoginToApp}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ErrorBoundary>
        <WebsiteNavigation
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onLoginToApp={() => handleShowAuth("signin")}
        />
      </ErrorBoundary>

      <ErrorBoundary>
        <main className="min-h-screen">{renderPage()}</main>
      </ErrorBoundary>

      <ErrorBoundary>
        <Footer onNavigate={handleNavigate} />
      </ErrorBoundary>

      <AuthModal
        isOpen={showAuthModal}
        onClose={handleCloseAuth}
        initialMode={authModalMode}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}

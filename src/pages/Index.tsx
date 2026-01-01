import { Suspense, lazy } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { ErrorBoundary } from "@/components/ErrorBoundary";

// Lazy load sections for better performance
const HeroSection = lazy(() => import("@/components/home/HeroSection").then(m => ({ default: m.HeroSection })));
const ServicesOverview = lazy(() => import("@/components/home/ServicesOverview").then(m => ({ default: m.ServicesOverview })));
const FeaturedWork = lazy(() => import("@/components/home/FeaturedWork").then(m => ({ default: m.FeaturedWork })));
const WhyUsSection = lazy(() => import("@/components/home/WhyUsSection").then(m => ({ default: m.WhyUsSection })));
const CTASection = lazy(() => import("@/components/home/CTASection").then(m => ({ default: m.CTASection })));

// Section loading fallback
const SectionLoader = () => (
  <div className="min-h-[400px] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-[#ed5041] border-t-transparent rounded-full animate-spin" />
  </div>
);

// Section error fallback
const SectionError = () => (
  <div className="min-h-[200px] flex items-center justify-center text-gray-400">
    <p>Content loading...</p>
  </div>
);

const Index = () => {
  return (
    <Layout>
      <SEO 
        title="Cinematic Media Production"
        description="Atlantic Creators Company - Full-service cinematic media production. Photography, videography, documentaries, podcast studio, and event coverage. Premium quality for brands, tourism, and events."
        url="https://www.theatlanticcreators.com/"
        keywords="media production, video production, photography, documentary, podcast studio, event coverage, film production, cinematic content, brand content, tourism media, Atlantic Creators"
      />
      <ErrorBoundary fallback={<SectionError />}>
        <Suspense fallback={<SectionLoader />}>
          <HeroSection />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<SectionError />}>
        <Suspense fallback={<SectionLoader />}>
          <ServicesOverview />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<SectionError />}>
        <Suspense fallback={<SectionLoader />}>
          <FeaturedWork />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<SectionError />}>
        <Suspense fallback={<SectionLoader />}>
          <WhyUsSection />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<SectionError />}>
        <Suspense fallback={<SectionLoader />}>
          <CTASection />
        </Suspense>
      </ErrorBoundary>
    </Layout>
  );
};

export default Index;

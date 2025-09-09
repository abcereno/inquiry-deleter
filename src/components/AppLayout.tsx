import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useIsMobile } from '@/hooks/use-mobile';
import Navigation from './Navigation';
import RetailHero from './RetailHero';
import PartnershipHero from './PartnershipHero';
import PartnershipFeatures from './PartnershipFeatures';
import Services from './Services';
import Process from './Process';
import Stats from './Stats';
import PartnerDashboard from './PartnerDashboard';
import Testimonials from './Testimonials';
import FAQ from './FAQ';
import Footer from './Footer';

const AppLayout: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState<'retail' | 'partnership'>('retail');

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Tab Navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-1 py-4">
            <button
              onClick={() => setActiveTab('retail')}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'retail'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Individual Services
            </button>
            <button
              onClick={() => setActiveTab('partnership')}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'partnership'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Partner Program
            </button>
          </div>
        </div>
      </div>

      {/* Conditional Content Based on Active Tab */}
      {activeTab === 'retail' ? (
        <>
          <RetailHero />
          <Services />
          <Process />
          <Stats />
          <Testimonials />
          <FAQ />
        </>
      ) : (
        <>
          <PartnershipHero />
          <PartnershipFeatures />
          <PartnerDashboard />
          <Stats />
          <Testimonials />
          <FAQ />
        </>
      )}
      
      <Footer />
    </div>
  );
};

export default AppLayout;

import React from 'react';
import { AlgorithmShowcase } from '../components/marketplace/AlgorithmShowcase';
import { CategoryMarquee } from '../components/marketplace/CategoryMarquee';
import { CommunityStrip } from '../components/marketplace/CommunityStrip';
import { MarketplaceFooter } from '../components/marketplace/MarketplaceFooter';
import { MarketplaceHeader } from '../components/marketplace/MarketplaceHeader';
import { MarketplaceHero } from '../components/marketplace/MarketplaceHero';
import { ProductShowcase } from '../components/marketplace/ProductShowcase';
import { SellAndFlow } from '../components/marketplace/SellAndFlow';

export default function MarketplaceHome() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white antialiased selection:bg-[#E60023]/35 selection:text-white">
      <MarketplaceHeader />
      <main>
        <MarketplaceHero />
        <CategoryMarquee />
        <ProductShowcase />
        <AlgorithmShowcase />
        <SellAndFlow />
        <CommunityStrip />
      </main>
      <MarketplaceFooter />
    </div>
  );
}

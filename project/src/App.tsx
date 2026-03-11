import React from 'react';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TeamPage from './components/TeamPage';
import NewsPage from './components/NewsPage';
import AboutPage from './components/AboutPage';
import PortfolioPage from './components/PortfolioPage';
import StrategyPage from './components/StrategyPage';
import CookieNoticePage from './components/CookieNoticePage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsOfUsePage from './components/TermsOfUsePage';
import DisclaimerPage from './components/DisclaimerPage';
import LegalNoticePage from './components/LegalNoticePage';
import IntermediariesPage from './components/IntermediariesPage';
import InvestorLoginPage from './components/InvestorLoginPage';
import ForOwnersPage from './components/ForOwnersPage';
import DilutiveEquityPage from './components/DilutiveEquityPage';
import ArticlePage from './components/ArticlePage';
import PEGuidePage from './components/PEGuidePage';
import MediaRelationsPage from './components/MediaRelationsPage';
import RegulatoryInformationPage from './components/RegulatoryInformationPage';
import DoNotSellPage from './components/DoNotSellPage';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'team' | 'news' | 'about' | 'portfolio' | 'strategy' | 'cookie-notice' | 'privacy-policy' | 'terms-of-use' | 'disclaimer' | 'legal-notice' | 'intermediaries' | 'investor-login' | 'for-owners' | 'dilutive-equity' | 'article' | 'pe-guide' | 'media-relations' | 'regulatory-information' | 'do-not-sell'>('home');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        onTeamClick={() => setCurrentPage('team')} 
        onHomeClick={() => setCurrentPage('home')}
        onNewsClick={() => setCurrentPage('news')}
        onAboutClick={() => setCurrentPage('about')}
        onPortfolioClick={() => setCurrentPage('portfolio')}
        onStrategyClick={() => setCurrentPage('strategy')}
        onInvestorLoginClick={() => setCurrentPage('investor-login')}
        onForOwnersClick={() => setCurrentPage('for-owners')}
      />
      <main className="flex-grow">
        {currentPage === 'home' ? (
          <Hero 
            onPortfolioClick={() => setCurrentPage('portfolio')}
            onStrategyClick={() => setCurrentPage('strategy')}
          />
        ) : currentPage === 'team' ? (
          <TeamPage />
        ) : currentPage === 'news' ? (
          <NewsPage onArticleClick={(page) => setCurrentPage(page)} />
        ) : currentPage === 'portfolio' ? (
          <PortfolioPage />
        ) : currentPage === 'strategy' ? (
          <StrategyPage />
        ) : currentPage === 'cookie-notice' ? (
          <CookieNoticePage />
        ) : currentPage === 'privacy-policy' ? (
          <PrivacyPolicyPage />
        ) : currentPage === 'terms-of-use' ? (
          <TermsOfUsePage />
        ) : currentPage === 'disclaimer' ? (
          <DisclaimerPage />
        ) : currentPage === 'legal-notice' ? (
          <LegalNoticePage />
        ) : currentPage === 'intermediaries' ? (
          <IntermediariesPage />
        ) : currentPage === 'investor-login' ? (
          <InvestorLoginPage />
        ) : currentPage === 'for-owners' ? (
          <ForOwnersPage />
        ) : currentPage === 'dilutive-equity' ? (
          <DilutiveEquityPage />
        ) : currentPage === 'article' ? (
          <ArticlePage onBackClick={() => setCurrentPage('news')} />
        ) : currentPage === 'pe-guide' ? (
          <PEGuidePage onBackClick={() => setCurrentPage('news')} />
        ) : currentPage === 'media-relations' ? (
          <MediaRelationsPage />
        ) : currentPage === 'regulatory-information' ? (
          <RegulatoryInformationPage />
        ) : currentPage === 'do-not-sell' ? (
          <DoNotSellPage />
        ) : (
          <AboutPage />
        )}
      </main>
      <Footer 
        onCookieNoticeClick={() => setCurrentPage('cookie-notice')}
        onPrivacyPolicyClick={() => setCurrentPage('privacy-policy')}
        onTermsOfUseClick={() => setCurrentPage('terms-of-use')}
        onDisclaimerClick={() => setCurrentPage('disclaimer')}
        onLegalNoticeClick={() => setCurrentPage('legal-notice')}
        onIntermediariesClick={() => setCurrentPage('intermediaries')}
        onMediaRelationsClick={() => setCurrentPage('media-relations')}
        onRegulatoryInformationClick={() => setCurrentPage('regulatory-information')}
        onDoNotSellClick={() => setCurrentPage('do-not-sell')}
      />
    </div>
  );
}

export default App;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Explore from './components/Explore';
import Create from './components/Create';
import NFTClaim from './components/NFTClaim';
import About from './components/About';
import ProposalDetails from './components/ProposalDetails';
import StakeModal from './components/StakeModal';
import { Page, Proposal } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('nft-claim');
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null);
  const [isStakeModalOpen, setIsStakeModalOpen] = useState(false);

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    if (page !== 'proposal-details') {
      setSelectedProposal(null);
    }
  };

  const handleProposalClick = (proposal: Proposal) => {
    setSelectedProposal(proposal);
    setCurrentPage('proposal-details');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'explore':
        return <Explore onProposalClick={handleProposalClick} />;
      case 'create':
        return <Create />;
      case 'nft-claim':
        return <NFTClaim />;
      case 'about':
        return <About />;
      case 'proposal-details':
        return selectedProposal ? (
          <ProposalDetails 
            proposal={selectedProposal} 
            onVoteClick={() => setIsStakeModalOpen(true)} 
          />
        ) : <Explore onProposalClick={handleProposalClick} />;
      default:
        return <NFTClaim />;
    }
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case 'dashboard': return 'My Dashboard';
      case 'explore': return 'Explore';
      case 'create': return 'Create Proposal';
      case 'nft-claim': return 'Genesis Drop';
      case 'about': return 'Vision';
      case 'proposal-details': return `Proposal ${selectedProposal?.id || ''}`;
      default: return '';
    }
  };

  return (
    <div className="bg-background-dark text-slate-100 min-h-screen flex overflow-hidden">
      <Sidebar currentPage={currentPage} onPageChange={handlePageChange} />
      
      <main className="flex-1 h-screen overflow-y-auto relative flex flex-col">
        {/* Background Glows */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]"></div>
        </div>

        <Header 
          title={getPageTitle()} 
          showBack={currentPage === 'proposal-details'}
          onBack={() => handlePageChange('explore')}
          showShare={currentPage === 'proposal-details'}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (selectedProposal?.id || '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <StakeModal 
        isOpen={isStakeModalOpen} 
        onClose={() => setIsStakeModalOpen(false)} 
        proposalTitle={selectedProposal?.title || ''}
      />
    </div>
  );
}

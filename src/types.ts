export type Page = 'dashboard' | 'explore' | 'create' | 'nft-claim' | 'about' | 'proposal-details';

export interface Proposal {
  id: string;
  title: string;
  ticker: string;
  description: string;
  status: 'Active' | 'Passed' | 'Failed';
  currentBNB: number;
  targetBNB: number;
  timeLeft?: string;
  proposer?: string;
  category?: string;
  votersCount?: number;
  isHot?: boolean;
  launchedDaysAgo?: number;
}

export interface MemeAsset {
  id: string;
  name: string;
  ticker: string;
  amount: string;
  source: string;
}

export interface RefundableVote {
  id: string;
  title: string;
  amount: string;
  reason: string;
}

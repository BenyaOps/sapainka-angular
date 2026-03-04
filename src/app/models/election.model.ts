export interface Candidate {
  id: number;
  name: string;
  party: string;
  pollPercentage: number;
  color: string;
  avatar: string;
}

export interface ProposalCategory {
  id: number;
  title: string;
  description: string;
  icon: string;
  proposalCount: number;
  tag: string;
}

// ─── Extended model for candidate detail page ───────────────────────────────

export interface CandidateProposal {
  category: string;
  categoryIcon: string;
  title: string;
  description: string;
  priority: 'alta' | 'media' | 'baja';
}

export interface CandidateTimeline {
  year: string;
  event: string;
  role: string;
}

export interface CandidateSocialLink {
  platform: 'twitter' | 'facebook' | 'instagram' | 'web';
  url: string;
  label: string;
}

export interface CandidateDetail extends Candidate {
  fullName: string;
  age: number;
  birthplace: string;
  profession: string;
  education: string;
  slogan: string;
  bio: string;
  pollTrend: number[];
  pollMonths: string[];
  proposals: CandidateProposal[];
  timeline: CandidateTimeline[];
  socialLinks: CandidateSocialLink[];
  strengths: string[];
  controversies: string[];
  viceCandidate: string;
  partyColor: string;
}

export interface ParticipantData {
  name: string;
  email: string;
  appName: string;
  photo: File | null;
  // Step 3 - Informações do Projeto
  appType: string; // Web, Mobile, Ambos
  mobileDeployment: string; // APK/IPA ou PWA
  isResponsive: string; // Sim ou Não
  niche: string;
  whyNiche: string;
  specificPain: string;
  whyPainExists: string;
  currentSolution: string;
  differentiator: string;
  essentialFeatures: string;
  // Step 4 - Detalhes Técnicos
  targetAudience: string;
  problem: string;
  solution: string;
  businessRules: string;
  authType: string;
  aiTech: string;
  aiTechnologies: string[];
  mvpLink: string;
  agreedToTerms: boolean;
}

export interface ParticipantProfile {
  id: string;
  name: string;
  team: string;
  avatarUrl: string;
}

export enum AppView {
  WIZARD = 'WIZARD',
  PARTICIPANTS = 'PARTICIPANTS',
  SUCCESS = 'SUCCESS',
  RULES = 'RULES',
}

export enum WizardStep {
  RULES = 1,
  PARTICIPANT = 2,
  PROJECT_INFO = 3,
  DETAILS = 4,
  SUBMISSION = 5,
}
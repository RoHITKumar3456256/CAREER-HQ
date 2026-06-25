export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  joinedDate: string;
}

export interface SectionScores {
  formatting: number;
  keywords: number;
  experience: number;
  education: number;
}

export interface PredictedQuestion {
  question: string;
  answer: string;
}

export interface RecommendedJob {
  title: string;
  company: string;
  location: string;
  salary: string;
  linkedinUrl: string;
  indeedUrl: string;
  naukriUrl: string;
}

export interface ATSAnalysisReport {
  score: number;
  sectionScores: SectionScores;
  technicalScore?: number;
  softSkillsScore?: number;
  experienceRelevance?: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  formattingFeedback: string[];
  fixesRequired: string[];
  contentSuggestions: string[];
  strengths: string[];
  weaknesses: string[];
  latexCode?: string;
  jobSearchQuery?: string;
  coldEmailScript?: string;
  profileRedFlags?: string[];
  upskillRoadmap?: Record<string, string>;
  behavioralStoryScript?: BehavioralStoryScript;
  salaryInsights?: SalaryInsights;
  linkedInProfileOptimization?: LinkedInProfileOptimization;
  predictedQuestions?: PredictedQuestion[];
  recommendedJobs?: RecommendedJob[];
}

export interface LinkedInProfileOptimization {
  headline: string;
  aboutSection: string;
  keySkillsToFeatured: string[];
}

export interface BehavioralStoryScript {
  targetHRQuestion: string;
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface SalaryInsights {
  predictedBracket: string;
  negotiationPitch: string;
}

export interface WorkExperience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  highlights: string[];
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  grade?: string;
  description?: string;
}

export interface LaTeXResumeDetails {
  personalInfo: {
    fullName: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    linkedin: string;
    github: string;
  };
  summary: string;
  experience: WorkExperience[];
  education: Education[];
  skills: string[];
  certifications: string[];
}

export interface CoverLetterDetails {
  candidateName: string;
  currentTitle: string;
  email: string;
  phone: string;
  companyName: string;
  jobTitle: string;
  resumeSummary: string;
  additionalNotes: string;
}

export interface LinkedInOptimizationReport {
  headlines: string[];
  about: string;
  skillsToHighlight: string[];
  actionItems: string[];
}

export interface JobRecommendation {
  title: string;
  company: string;
  matchPercentage: number;
  location: string;
  salaryRange: string;
  whyFit: string;
  matchedSkills: string[];
  missingSkills: string[];
  interviewQuestions: string[];
}

export interface JobRecommendationReport {
  jobs: JobRecommendation[];
}

export interface SubscriptionState {
  tier: "free" | "credits" | "pro";
  scansUsed: number;
  scansLimit: number;
  remainingCredits: number;
  stripeCustomerId?: string;
  subscriptionActive: boolean;
}

export type AgeBand = '4-6' | '7-8' | '9-10';
export type ChildAge = 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type LanguageMode = 'en' | 'hi' | 'hi-en';
export type PlayMode = 'together' | 'solo';
export type BuddyId = 'tiger' | 'elephant' | 'peacock' | 'monkey' | 'turtle' | 'fox';
export type StreetTone = 'mango' | 'parrot' | 'peacock' | 'gulabi';
export type DailyLimitMinutes = 15 | 20 | 30 | 45;

export interface BilingualText {
  en: string;
  hi: string;
  hinglish?: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  age: ChildAge;
  language: LanguageMode;
  buddy: BuddyId;
  playMode: PlayMode;
  showParentTips: boolean;
  dailyLimitMinutes: DailyLimitMinutes;
  createdAt: string;
}

export interface ChildProgress {
  completedNodes: Record<string, number>; // nodeId -> best stars (1-3)
  claimedTreasures: string[]; // nodeIds
  collectedStickers: string[]; // stickerIds
  coins: number;
  streak: number;
  lastActivityDate: string | null; // YYYY-MM-DD local
  dailyDate: string; // YYYY-MM-DD local
  dailyLessonsCount: number;
  dailyGoalCelebratedDate: string | null;
  activeSecondsToday: number;
  extraMinutesGrantedToday: number;
}

export interface AppStorageState {
  version: number;
  guardianConsent: boolean;
  activeProfileId: string | null;
  profiles: ChildProfile[];
  progressByProfile: Record<string, ChildProgress>;
}

export type ExerciseType = 'count' | 'pick' | 'pay' | 'sort' | 'sell' | 'budget' | 'story';

export interface CountExercise {
  id: string;
  type: 'count';
  prompt: BilingualText;
  parentTip?: BilingualText;
  objectId: string;
  targetCount: number;
  choices: number[];
}

export interface PickOption {
  id: string;
  label: BilingualText;
  artId: string;
  isCorrect: boolean;
}

export interface PickExercise {
  id: string;
  type: 'pick';
  prompt: BilingualText;
  parentTip?: BilingualText;
  options: PickOption[];
  explanation: BilingualText;
}

export interface PayExercise {
  id: string;
  type: 'pay';
  prompt: BilingualText;
  parentTip?: BilingualText;
  itemName: BilingualText;
  itemArtId: string;
  targetAmount: number;
  availableDenominations: number[];
}

export interface SortItem {
  id: string;
  label: BilingualText;
  artId: string;
  category: 'need' | 'want';
  note: BilingualText;
}

export interface SortExercise {
  id: string;
  type: 'sort';
  prompt: BilingualText;
  parentTip?: BilingualText;
  leftBin: { id: 'need'; label: BilingualText };
  rightBin: { id: 'want'; label: BilingualText };
  items: SortItem[];
}

export interface SellPriceOption {
  price: number;
  customers: number;
  costPerUnit: number;
}

export interface SellExercise {
  id: string;
  type: 'sell';
  prompt: BilingualText;
  parentTip?: BilingualText;
  itemName: BilingualText;
  itemArtId: string;
  options: SellPriceOption[];
  question: BilingualText;
  bestPrice: number;
  explanation: BilingualText;
}

export interface BudgetItem {
  id: string;
  label: BilingualText;
  artId: string;
  price: number;
}

export interface BudgetExercise {
  id: string;
  type: 'budget';
  prompt: BilingualText;
  parentTip?: BilingualText;
  budget: number;
  requiredCount: number;
  items: BudgetItem[];
}

export interface StoryPanel {
  id: string;
  artId: string;
  text: BilingualText;
}

export interface StoryQuestion {
  id: string;
  prompt: BilingualText;
  options: { id: string; label: BilingualText; isCorrect: boolean }[];
  explanation: BilingualText;
}

export interface StoryExercise {
  id: string;
  type: 'story';
  title: BilingualText;
  parentTip?: BilingualText;
  panels: StoryPanel[];
  questions: StoryQuestion[];
}

export type Exercise =
  | CountExercise
  | PickExercise
  | PayExercise
  | SortExercise
  | SellExercise
  | BudgetExercise
  | StoryExercise;

export type NodeKind = 'lesson' | 'story' | 'treasure';

export interface StreetNode {
  id: string;
  streetId: string;
  kind: NodeKind;
  title: BilingualText;
  artId: string;
  stickerId?: string;
  stickerName?: BilingualText;
  exercises: Exercise[];
}

export interface StreetData {
  id: string;
  unitNumber: number;
  tone: StreetTone;
  eyebrow: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  nodes: StreetNode[];
}

export interface WorldCurriculum {
  ageBand: AgeBand;
  worldTitle: BilingualText;
  streets: StreetData[];
}

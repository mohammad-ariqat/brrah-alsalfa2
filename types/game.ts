export interface Category {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: string;
  topics: string[];
}

export interface Player {
  id: string;
  name: string;
  isInformed: boolean;
  hasAsked: boolean;
  hasBeenAsked: boolean;
}

export interface QuestionRound {
  questionerId: string;
  answererId: string;
  roundNumber: number;
}

export interface GameState {
  category: string | null;
  topic: string | null;
  players: Player[];
  cluelessPlayerId: string | null;
  currentRound: number;
  questionRounds: QuestionRound[];
  gamePhase: 'category' | 'setup' | 'distribution' | 'playing' | 'voting' | 'second-round' | 'ended';
  currentPlayerIndex: number; // For role distribution
  isSecondRound: boolean; // Track if we're in the second round
  currentAskerIndex: number; // For second round - who picks the answerer
}

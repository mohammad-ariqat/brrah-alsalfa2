import { Player, QuestionRound } from '@/types/game';

export const selectRandomClueless = (players: Player[]): string => {
  const randomIndex = Math.floor(Math.random() * players.length);
  return players[randomIndex].id;
};

export const selectRandomTopic = (topics: string[]): string => {
  const randomIndex = Math.floor(Math.random() * topics.length);
  return topics[randomIndex];
};

export const getNextQuestionRound = (
  players: Player[],
  previousRounds: QuestionRound[]
): QuestionRound | null => {
  // Find players who haven't asked yet
  const playersWhoHaventAsked = players.filter(p => !p.hasAsked);
  
  if (playersWhoHaventAsked.length === 0) {
    return null; // Game should end
  }

  // Select random questioner from those who haven't asked
  const questioner = playersWhoHaventAsked[
    Math.floor(Math.random() * playersWhoHaventAsked.length)
  ];

  // Find players who can answer (not the questioner, preferably haven't been asked)
  let possibleAnswerers = players.filter(
    p => p.id !== questioner.id && !p.hasBeenAsked
  );

  // If everyone has been asked, allow anyone except questioner
  if (possibleAnswerers.length === 0) {
    possibleAnswerers = players.filter(p => p.id !== questioner.id);
  }

  // Select random answerer
  const answerer = possibleAnswerers[
    Math.floor(Math.random() * possibleAnswerers.length)
  ];

  return {
    questionerId: questioner.id,
    answererId: answerer.id,
    roundNumber: previousRounds.length + 1
  };
};

export const updatePlayersAfterRound = (
  players: Player[],
  round: QuestionRound
): Player[] => {
  return players.map(player => {
    if (player.id === round.questionerId) {
      return { ...player, hasAsked: true };
    }
    if (player.id === round.answererId) {
      return { ...player, hasBeenAsked: true };
    }
    return player;
  });
};

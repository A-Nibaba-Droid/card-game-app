const initialState = {
  currentRoom: null,
  players: [],
  gameState: 'waiting',
  myCards: [],
  discardPile: [],
  currentPlayer: null,
  loading: false,
};

const gameReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'JOIN_ROOM':
      return { ...state, currentRoom: action.payload, loading: false };
    case 'START_GAME':
      return {
        ...state,
        gameState: 'playing',
        players: action.payload.players,
        myCards: action.payload.myCards,
      };
    case 'UPDATE_CARDS':
      return { ...state, myCards: action.payload };
    case 'PLAY_CARD':
      return { ...state, discardPile: action.payload };
    case 'END_GAME':
      return { ...state, gameState: 'finished', currentRoom: null };
    default:
      return state;
  }
};

export default gameReducer;

const initialState = {
  profile: null,
  stats: null,
  friends: [],
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_PROFILE':
      return { ...state, profile: action.payload };
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    case 'SET_FRIENDS':
      return { ...state, friends: action.payload };
    default:
      return state;
  }
};

export default userReducer;

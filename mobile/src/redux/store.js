import { createStore, combineReducers } from 'redux';
import authReducer from './reducers/authReducer';
import gameReducer from './reducers/gameReducer';
import userReducer from './reducers/userReducer';

const rootReducer = combineReducers({
  auth: authReducer,
  game: gameReducer,
  user: userReducer,
});

const store = createStore(rootReducer);

export default store;

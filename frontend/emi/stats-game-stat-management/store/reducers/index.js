import {combineReducers} from 'redux';
import gameStats from './GameStats.reducer';

const reducer = combineReducers({
    gameStats,
});

export default reducer;

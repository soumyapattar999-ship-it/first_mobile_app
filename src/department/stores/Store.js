//dependencies
import {createStore, combineReducers, applyMiddleware} from 'redux';
import {thunk} from 'redux-thunk';

//packages within the application
import login from '../reducers/UserLoginReducer';
import grievanceList from '../reducers/GrievanceListReducer';

const rootReducer = combineReducers({
  login :login,
  grievanceList:grievanceList,
});

const strore=  createStore(rootReducer, applyMiddleware(thunk))

export default strore

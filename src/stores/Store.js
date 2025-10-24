//dependencies
import {createStore, combineReducers, applyMiddleware} from 'redux';
import {thunk} from 'redux-thunk';

//packages within the application
import login from '../reducers/loginReducer';
import citizenInformation from '../reducers/citizenInformationReducer';
import registration from '../reducers/registrationReducer';
import registeredCitizenInfo from '../reducers/registeredCitizenInfoReducer';
import grievanceList from '../reducers/GrievanceListReducer';
import deptGrievanceList from '../reducers/DeptGrievanceListReducer';
import grievanceSubmit from '../reducers/grievanceSubmitReducer';
import grievanceFeedback from '../reducers/grievanceFeedbackReducer';
import myProfile from '../reducers/MyProfileReducer';
import deptLogin from '../reducers/UserLoginReducer';
import deRegister from '../reducers/deRegisterReducer';

const rootReducer = combineReducers({
  login :login,
  citizenInformation:citizenInformation,
  registration:registration,
  registeredCitizenInfo: registeredCitizenInfo,
  grievanceList:grievanceList,
  grievanceSubmit: grievanceSubmit,
  grievanceFeedback: grievanceFeedback,
  myProfile: myProfile,
  deptLogin:deptLogin,
  deptGrievanceList:deptGrievanceList,
  deRegister:deRegister,
});

const store=  createStore(rootReducer, applyMiddleware(thunk))

export default store

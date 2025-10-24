import { combineReducers } from 'redux';
const citizenInformationState ={
isGettingCitizenData:false,
RegisteredcitizenInfo: '',
error:'',
}

// get registered citizen Information
export default registeredCitizenInfo = (state = citizenInformationState, action)=>{
  switch (action.type) {
    case 'REGISTERED_CITIZEN_INFO_START':
    return Object.assign({}, state, { isGettingCitizenData: true })
  case 'REGISTERED_CITIZEN_INFO_SUCCESS':
   return Object.assign({}, state, { RegisteredcitizenInfo: action.payload, isGettingCitizenData: false })
  case 'REGISTERED_CITIZEN_INFO_FAILURE':
   return Object.assign({}, state, { error: action.payload, isGettingCitizenData: false })

    default:
      return state;
  }

}

import { combineReducers } from 'redux';
const citizenInformationState ={
isGettingCitizenInfo:false,
isCitizenDataSuccess:false,
citizenInfo: [],
mobileNumber: '',
multiRecordIndex:0,

citizenInfoError:'',


userSendotpModel:[],
  isSendotpIn:false,
  isSendotpSuccess:false,
  SendotpError:'',
  flag:0,

  ReCitizenRegistertionModal:[],
  isReCitizenRegistertionIn:false,
  isReCitizenRegistertionSuccess:false,
  ReCitizenRegistertionError:''
}

export default citizenInformation = (state = citizenInformationState, action)=>{
  switch (action.type) {

    case 'SENDOTP_START':
          return Object.assign({}, state, { isSendotpIn: true, isSendotpSuccess: false, flag:action.flag })
        case 'SENDOTP_SUCCESS':
          return Object.assign({}, state, { userSendotpModel: action.payload, isSendotpIn: false, isSendotpSuccess:true, flag:action.flag })
        case 'SENDOTP_FAILURE':
          return Object.assign({}, state, { SendotpError: action.payload, isSendotpIn: false, isSendotpSuccess:false, flag:action.flag })

        case 'SET_IS_SENDOTP_SUCCESS':
          return Object.assign({}, state, { isSendotpSuccess:false })

        case 'SET_SENDOTP_ERROR':
          return Object.assign({}, state, { SendotpError:'' })


    case 'CITIZEN_INFORMATION_START':
    return Object.assign({}, state, { isGettingCitizenInfo: true, isCitizenDataSuccess:false })
  case 'CITIZEN_INFORMATION_SUCCESS':
   return Object.assign({}, state, { citizenInfo: action.payload, isGettingCitizenInfo: false, isCitizenDataSuccess:true })
  case 'CITIZEN_INFORMATION_FAILURE':
   return Object.assign({}, state, { error: action.payload, isGettingCitizenInfo: false, isCitizenDataSuccess:false })

case 'SET_CITIZEN_DATA_SUCCESS':
  return Object.assign({}, state, { isCitizenDataSuccess:false })

case 'PASS_DATA':
  return Object.assign({}, state, { mobileNumber:action.mobileNumber, multiRecordIndex:action.multiRecordIndex })
  break;


  case 'RECITIZENREGISTERTION_START':
    return Object.assign({}, state, { isReCitizenRegistertionIn: true, isReCitizenRegistertionSuccess:false })
  case 'RECITIZENREGISTERTION_SUCCESS':
   return Object.assign({}, state, { ReCitizenRegistertionModal: action.payload, isReCitizenRegistertionIn: false, isReCitizenRegistertionSuccess:true })
  case 'RECITIZENREGISTERTION_FAILURE':
   return Object.assign({}, state, { ReCitizenRegistertionError: action.payload, isReCitizenRegistertionIn: false, isReCitizenRegistertionSuccess:false })

case 'SET_RECITIZENREGISTERTION_SUCCESS':
  return Object.assign({}, state, { isReCitizenRegistertionSuccess:false })
    default:
      return state;
  }

}

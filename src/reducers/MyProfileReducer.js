import {PERMANENT_ADDRESS,PRESENT_ADDRESS, OTHER_ADDRESS, CREATION_MODE} from '../constants/Constants';

const myProfileState ={

  saveMyProfileData:[],
  isMyprofileSaving:false,
  isRegistrationSuccess:false,
  myprofileSaveError:'',
}

export default myProfile = (state = myProfileState, action)=>{
  switch (action.type) {
    // user registration
    case 'REGISTRATION_START':
      return Object.assign({}, state, { isMyprofileSaving: true, isRegistrationSuccess: false })
    case 'REGISTRATION_SUCCESS':
      return Object.assign({}, state, { saveMyProfileData: action.payload, isMyprofileSaving: false, isRegistrationSuccess:true })
    case 'REGISTRATION_FAILURE':
      return Object.assign({}, state, { error: action.payload, isMyprofileSaving: false, isRegistrationSuccess:false })

      case 'SET_IS_REGISTRATION_SUCCESS':
            return Object.assign({}, state, { isRegistrationSuccess:false })

      case 'SET_REGISTRATION_ERROR':
          return Object.assign({}, state, { myprofileSaveError:'' })
    default:
      return state;
  }

}

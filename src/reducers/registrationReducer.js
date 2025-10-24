import {PERMANENT_ADDRESS,PRESENT_ADDRESS, OTHER_ADDRESS, CREATION_MODE} from '../constants/Constants';

const registrationState ={
  isGettingDistrictList:false,
  isGettingTalukList:false,
  isGettingGPList:false,
  isGettingVillageList:false,

  districtListData:  [],
  permanentTalukListData: [],
  presentTalukListData: [],
  otherTalukListData: [],
  permanentgPListData: [],
  presentgPListData: [],
  othergPListData: [],
  permanentVillageListData: [],
  presentVillageListData: [],
  otherVillageListData: [],

  userRegistrationData:[],
  isRegistering:false,
  isRegistrationSuccess:false,
  registrationError:'',

  PasswordSaveData:[],
  isPasswordSaving:false,
  isPasswordSaveSuccess:false,
  passwordError:'',

  error:'',
}

export default registration = (state = registrationState, action)=>{
  switch (action.type) {
    // Fetch district list
    case 'DISTRICT_LIST_START':
      return Object.assign({}, state, { isGettingDistrictList: true })
    case 'DISTRICT_LIST_SUCCESS':
      return Object.assign({}, state, { districtListData: action.payload, isGettingDistrictList: false })
    case 'DISTRICT_LIST_FAILURE':
      return Object.assign({}, state, { error: action.payload, isGettingDistrictList: false })

    // Fetch Taluk list
    case 'TALUK_LIST_START':
      return Object.assign({}, state, { isGettingTalukList: true })
    case 'TALUK_LIST_SUCCESS':
      if(action.flag === PERMANENT_ADDRESS){
        return Object.assign({}, state, { permanentTalukListData: action.payload, isGettingTalukList: false })
      }else if(action.flag === PRESENT_ADDRESS){
        return Object.assign({}, state, { presentTalukListData: action.payload, isGettingTalukList: false })
      }else if(action.flag === OTHER_ADDRESS){
        return Object.assign({}, state, { otherTalukListData: action.payload, isGettingTalukList: false })
      }
    case 'TALUK_LIST_FAILURE':
      return Object.assign({}, state, { error: action.payload, isGettingTalukList: false })

    //Fetch Gram Panchayat list
    case 'GP_LIST_START':
      return Object.assign({}, state, { isGettingGPList: true })
    case 'GP_LIST_SUCCESS':
      if(action.flag === PERMANENT_ADDRESS){
        return Object.assign({}, state, { permanentgPListData: action.payload, isGettingGPList: false })
      }else if(action.flag === PRESENT_ADDRESS){
        return Object.assign({}, state, { presentgPListData: action.payload, isGettingGPList: false })
      }else if(action.flag === OTHER_ADDRESS){
        return Object.assign({}, state, { othergPListData: action.payload, isGettingGPList: false })
      }
    case 'GP_LIST_FAILURE':
      return Object.assign({}, state, { error: action.payload, isGettingGPList: false })

    //Fetch Village list
    case 'VILLAGE_LIST_START':
      return Object.assign({}, state, { isGettingVillageList: true })
    case 'VILLAGE_LIST_SUCCESS':
      if(action.flag === PERMANENT_ADDRESS){
        return Object.assign({}, state, { permanentVillageListData: action.payload, isGettingVillageList: false })
      }else if(action.flag === PRESENT_ADDRESS){
        return Object.assign({}, state, { presentVillageListData: action.payload, isGettingVillageList: false })
      }else if(action.flag === OTHER_ADDRESS){
        return Object.assign({}, state, { otherVillageListData: action.payload, isGettingVillageList: false })
      }
    case 'VILLAGE_LIST_FAILURE':
      return Object.assign({}, state, { error: action.payload, isGettingVillageList: false })

    // user registration
    case 'REGISTRATION_START':
      return Object.assign({}, state, { isRegistering: true, isRegistrationSuccess: false })
    case 'REGISTRATION_SUCCESS':
      return Object.assign({}, state, { userRegistrationData: action.payload, isRegistering: false, isRegistrationSuccess:true })
    case 'REGISTRATION_FAILURE':
      return Object.assign({}, state, { error: action.payload, isRegistering: false, isRegistrationSuccess:false })

    // user password saving
    case 'SAVE_PASSWORD_START':
      return Object.assign({}, state, { isPasswordSaving: true,  isPasswordSaveSuccess:false})
    case 'SAVE_PASSWORD_SUCCESS':
      return Object.assign({}, state, { PasswordSaveData: action.payload, isPasswordSaving: false, isPasswordSaveSuccess:true})
    case 'SAVE_PASSWORD_FAILURE':
      return Object.assign({}, state, { passwordError: action.payload, isPasswordSaving: false, isPasswordSaveSuccess:false})

      case 'SET_IS_REGISTRATION_SUCCESS':
            return Object.assign({}, state, { isRegistrationSuccess:false })

      case 'SET_REGISTRATION_ERROR':
          return Object.assign({}, state, { registrationError:'' })

          case 'SET_IS_PASSWORD_SUCCESS':
                return Object.assign({}, state, { isPasswordSaveSuccess:false })

          case 'SET_PASSWORD_ERROR':
              return Object.assign({}, state, { passwordError:'' })

    default:
      return state;
  }

}

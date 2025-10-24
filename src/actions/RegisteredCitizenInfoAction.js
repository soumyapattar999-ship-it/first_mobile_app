import axios from 'axios'
import {APIs} from '../constants/API_Constants';

// get registered citizen Information
export const registeredCitizenInfo = (registrationId) => {
    console.log("registrationId",registrationId)
    return (dispatch, getState) => {
        dispatch({ type: 'REGISTERED_CITIZEN_INFO_START' })
        axios.get(APIs+'/WebAPIGetCitizenRegistrationDetails?CitizenRegistrationID='+registrationId).then(function (response) {
          dispatch({ type: 'REGISTERED_CITIZEN_INFO_SUCCESS', payload: response.data })
          console.log('villagewww',response.data)
        }).catch(function (error) {
            dispatch({ type: 'REGISTERED_CITIZEN_INFO_FAILURE', payload: error })
        })
    }
}

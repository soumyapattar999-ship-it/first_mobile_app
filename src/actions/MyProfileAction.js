import axios from 'axios'
import {APIs} from '../constants/API_Constants';

// citizen registration
export const saveMyProfile = (registrationValues) => {
    return (dispatch, getState) => {
        dispatch({ type: 'REGISTRATION_START' })
        axios.post(APIs+'/APIUpdateRegistration', registrationValues).then(function (response) {
          dispatch({ type: 'REGISTRATION_SUCCESS', payload: response.data })
          console.log("registrationValues",response.data)
        }).catch(function (error) {
            dispatch({ type: 'REGISTRATION_FAILURE', payload: error })
        })
    }
}

// set grievancesLoadSuccess to initial state
export const setIsRegistrationSuccessSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_REGISTRATION_SUCCESS' })
    }
}

// set grievancesLoadSuccess to initial state
export const setMyprofileSaveError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_REGISTRATION_ERROR' })
    }
}

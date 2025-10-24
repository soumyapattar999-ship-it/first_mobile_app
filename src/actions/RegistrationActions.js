import axios from 'axios'
import {APIs} from '../constants/API_Constants';

//get district list
export const getDistrictList = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DISTRICT_LIST_START' })
        axios.get(APIs+'/GetDisticts').then(function (response) {
          dispatch({ type: 'DISTRICT_LIST_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'DISTRICT_LIST_FAILURE', payload: error })
            console.log("Error fetching district list: ", error);
        })
    }
}

//get taluk list
export const getTalukList = (dist_id, flag) => {
    return (dispatch, getState) => {
        dispatch({ type: 'TALUK_LIST_START' })
        axios.get(APIs+'/GetTaluks?_dist='+dist_id).then(function (response) {
          dispatch({ type: 'TALUK_LIST_SUCCESS', payload: response.data.Data, flag:flag })
        }).catch(function (error) {
            dispatch({ type: 'TALUK_LIST_FAILURE', payload: error })
        })
    }
}

//get gram panchayat list
export const getGpList = (talukId, flag) => {
    return (dispatch, getState) => {
        dispatch({ type: 'GP_LIST_START' })
        axios.get(APIs+"/GetPanchayats?Taluk="+talukId).then(function (response) {
          dispatch({ type: 'GP_LIST_SUCCESS', payload: response.data.Data, flag:flag })
        }).catch(function (error) {
            dispatch({ type: 'GP_LIST_FAILURE', payload: error })
        })
    }
}

//get village list
export const getVillageList = (gpId, flag) => {
    return (dispatch, getState) => {
        dispatch({ type: 'VILLAGE_LIST_START' })
        axios.get(APIs+'/GetVillages?Panchayat='+gpId).then(function (response) {
        dispatch({ type: 'VILLAGE_LIST_SUCCESS', payload: response.data.Data, flag:flag })
        }).catch(function (error) {
            dispatch({ type: 'VILLAGE_LIST_FAILURE', payload: error })
        })
    }
}

// citizen registration
export const userRegistration = (registrationValues) => {
    console.log("API called")
    return (dispatch, getState) => {
        dispatch({ type: 'REGISTRATION_START' })
        axios.post(APIs+'/PostSaveRegistration', registrationValues).then(function (response) {
          dispatch({ type: 'REGISTRATION_SUCCESS', payload: response.data })
          console.log("API Resoponce",response.data)
        }).catch(function (error) {
            dispatch({ type: 'REGISTRATION_FAILURE', payload: error })
             if (axios.isAxiosError(error)) {
    console.log('AxiosError:', error.response?.data); // Most helpful
  } else {
    console.log('Unexpected error:', error);
  }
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
export const setRegistrationError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_REGISTRATION_ERROR' })
    }
}
// save password after registration
export const savePassword = (savePasswordValues) => {
    return (dispatch, getState) => {
        dispatch({ type: 'SAVE_PASSWORD_START' })
        axios.post(APIs+'/PostPasswordGeneration', savePasswordValues).then(function (response) {
          dispatch({ type: 'SAVE_PASSWORD_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'SAVE_PASSWORD_FAILURE', payload: error })
        })
    }
}

// set grievancesLoadSuccess to initial state
export const setIsPasswordSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_PASSWORD_SUCCESS' })
    }
}

// set grievancesLoadSuccess to initial state
export const setPasswordError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_PASSWORD_ERROR' })
    }
}

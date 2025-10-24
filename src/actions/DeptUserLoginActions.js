import axios from 'axios'
import {APIs} from '../constants/API_Constants';

// department login using otp
export const sendOtp = (loginValues) => {
    return (dispatch, getState) => {
        dispatch({ type: 'LOGIN_START' })
        axios.post(APIs+'/OfficerSendOTP', loginValues).then(function (response) {
            dispatch({ type: 'LOGIN_SUCCESS', payload: response.data})
        }).catch(function (error) {
            dispatch({ type: 'LOGIN_FAILURE', payload: error })
        })
    }
}

// set isloginSuccess to initial state
export const setLoginSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_LOGIN_SUCCESS' })
    }
}

// set loginError to initial state
export const setLoginError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_LOGIN_ERROR' })
    }
}

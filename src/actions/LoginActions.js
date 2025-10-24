import axios from 'axios'
import {APIs} from '../constants/API_Constants';


// Department login using OTP
export const sendOtp = (loginValues) => {
    return (dispatch, getState) => {
        dispatch({ type: 'LOGIN_START' })
       axios.post(APIs+'/CitizenLoginSendOTP',loginValues).then(function (response) {
            dispatch({ type: 'LOGIN_SUCCESS', payload: response.data})
            console.log('loginvalues',response.data)
        }).catch(function (error) {
                console.log('Error sending OTP:', error);
                let message = '';

            if (error.response && typeof error.response.data === 'string') {
                message = error.response.data;
            } else if (error.response && error.response.data.message) {
                message = error.response.data.message;
            } else if (error.message) {
                message = error.message;
            } else {
                message = 'Unknown error';
            }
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


import axios from 'axios'
import {APIs} from '../constants/API_Constants';

// department login using otp
export const sendOtp = (mobileNumber, flag) => {
    console.log("mobileNumber, flag",mobileNumber, flag)
    return (dispatch, getState) => {
        dispatch({ type: 'SENDOTP_START' })
        if(flag == 0){
          axios.get(APIs+'/GetCitizenRegistrationSendOTP?MobileNumber='+mobileNumber).then(function (response) {
              dispatch({ type: 'SENDOTP_SUCCESS', payload: response.data, flag: flag})
              console.log("-----------------flag0",response.data, flag)
          }).catch(function (error) {
              dispatch({ type: 'SENDOTP_FAILURE', payload: error })
          })
        }else if (flag == 1) {
          axios.get(APIs+'/GetCitizenForgotpasswordSendOTP?MobileNumber='+mobileNumber).then(function (response) {
              dispatch({ type: 'SENDOTP_SUCCESS', payload: response.data, flag: flag})
              console.log("-----------------flag1",response.data, flag)
          }).catch(function (error) {
              dispatch({ type: 'SENDOTP_FAILURE', payload: error })
          })
        }

    }
}

// set isloginSuccess to initial state
export const setSendotpSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_SENDOTP_SUCCESS' })
    }
}

// set loginError to initial state
export const setSendotpError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_SENDOTP_ERROR' })
    }
}

export const getCitizenInformation = (otherIdNumber, idProofNumber, aadhaarNumber, iDProofType, otherIDProof) => {
    return (dispatch, getState) => {
        dispatch({ type: 'CITIZEN_INFORMATION_START' })
        axios.get(APIs+'/GetCitizen?OtherIDNumber='+otherIdNumber+'&Id_Proof_Number='+idProofNumber+'&AadhaarNumber='+aadhaarNumber+'&IDProofType='+iDProofType+'&OtherIDProof='+otherIDProof).then(function (response) {
            dispatch({ type: 'CITIZEN_INFORMATION_SUCCESS', payload: response.data })

        }).catch(function (error) {
            dispatch({ type: 'CITIZEN_INFORMATION_FAILURE', payload: error })
        })
    }
}

// set isCitizenDataSuccess to initial state
export const setCitizenDataSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_CITIZEN_DATA_SUCCESS' })
    }
}

export const passDataForRegistration = (mobileNumber, multiRecordIndex) => {
    return (dispatch, getState) => {
        dispatch({ type: 'PASS_DATA', mobileNumber: mobileNumber, multiRecordIndex: multiRecordIndex })
    }
}

export const getReCitizenRegistertion= (mobileNumber) => {
    console.log("getReCitizenRegistertion api hit", mobileNumber)
    return (dispatch, getState) => {
        dispatch({ type: 'RECITIZENREGISTERTION_START' })
      
        axios.post(APIs+'/ReRegisterCitizen?MobileNumber='+mobileNumber).then(function (response) {
          
            dispatch({ type: 'RECITIZENREGISTERTION_SUCCESS', payload: response.data })
            console.log("RECITIZENREGISTERTION_SUCCESS",response.data)

        }).catch(function (error) {
            dispatch({ type: 'RECITIZENREGISTERTION_FAILURE', payload: error })
            console.log("RECITIZENREGISTERTION_FAILURE",error)
        })
    }
}

// set isCitizenDataSuccess to initial state
export const setReCitizenRegistertionSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_RECITIZENREGISTERTION_SUCCESS' })
    }
}
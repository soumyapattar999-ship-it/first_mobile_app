import axios from 'axios'
import {APIs} from '../constants/API_Constants';

export const getDeRegisterList = (mobileNumber) => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEREGISTER_LIST_START' })

      
    axios.post(APIs+'/DeRegistrationUser?mob='+mobileNumber).then(function (response) {
        dispatch({ type: 'DEREGISTER_LIST_SUCCESS', payload: response.data })
        console.log("Dereg response.data", response.data)
      }).catch(function (error) {
         dispatch({ type: 'DEREGISTER_LIST_FAILURE', payload: error })
   })
    }
}
export const setDeRegisterSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_DEREGISTER_SUCCESS' })
    }
}

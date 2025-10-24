import axios from 'axios'
import {APIs} from '../constants/API_Constants';

export const submitFeedback = (grievanceFeedbackValues) => {
    return (dispatch, getState) => {
        dispatch({ type: 'SUBMIT_FEEDBACK_START' })
        
        axios.post(APIs+'/PostSaveGrevienceFeedBack',grievanceFeedbackValues).then(function (response) {
            dispatch({ type: 'SUBMIT_FEEDBACK_SUCCESS', payload: response.data })
        }).catch(function (error) {
          dispatch({ type: 'SUBMIT_FEEDBACK_FAILURE', payload: error })
        })
    }
}

export const setisFeedbackSubmitSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_FEEDBACK_SUCCESS' })
    }
}

export const setFeedbackSubmitError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_FEEDBACK_SUBMIT_ERROR' })
    }
}

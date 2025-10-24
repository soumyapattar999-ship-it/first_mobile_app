import { combineReducers } from 'redux';

const grievanceFeedbackState ={

  isFeedbackSubmitting: false,
  isFeedbackSubmitSuccess: false,
  saveFeedbackData:[],
  feedbackSubmitError:'',

}
export default grievanceFeedback = (state = grievanceFeedbackState, action)=>{
  switch (action.type) {
      //Submit grievance feedback
      case 'SUBMIT_FEEDBACK_START':
        return Object.assign({}, state, { isFeedbackSubmitting: true, isFeedbackSubmitSuccess:false })
      case 'SUBMIT_FEEDBACK_SUCCESS':
        return Object.assign({}, state, { saveFeedbackData: action.payload, isFeedbackSubmitting: false, isFeedbackSubmitSuccess:true })
      case 'SUBMIT_FEEDBACK_FAILURE':
        return Object.assign({}, state, { feedbackSubmitError: action.payload, isFeedbackSubmitting: false, isFeedbackSubmitSuccess:false})

      case 'SET_IS_FEEDBACK_SUCCESS':
        return Object.assign({}, state, { isFeedbackSubmitSuccess: false })

      case 'SET_FEEDBACK_SUBMIT_ERROR':
        return Object.assign({}, state, { feedbackSubmitError: '' })

    default:
      return state;
  }
}

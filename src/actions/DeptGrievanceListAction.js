import axios from 'axios'
import {APIs} from '../constants/API_Constants';


export const getGrievanceList = (fields) => {
  console.log("postId",fields.postId)
  return (dispatch, getState) => {
    dispatch({ type: 'DEPT_GRIEVANCE_LIST_START' })
      axios.get(APIs+'/GetGrievancesforDepartmentAPI?Post_ID='+fields.postId).then(function (response) {
      dispatch({ type: 'DEPT_GRIEVANCE_LIST_SUCCESS', payload: response.data })
      console.log("response.datapost",response.data)
    }).catch(function (error) {
      dispatch({ type: 'DEPT_GRIEVANCE_LIST_FAILURE', payload: error })
    })
  }
}

// get Grievance List for officer
export const getGrievanceItemDetails = (grievanceId) => {
  return (dispatch, getState) => {
    dispatch({ type: 'DEPT_GRIEVANCE_ITEM_DETAILS_START' })
    axios.get(APIs+'/GetGrievancesforDepartmentPreview?_grievance_id='+grievanceId).then(function (response) {
      dispatch({ type: 'DEPT_GRIEVANCE_ITEM_DETAILS_SUCCESS', payload: response.data })
    }).catch(function (error) {
      dispatch({ type: 'DEPT_GRIEVANCE_ITEM_DETAILS_FAILURE', payload: error })
    })
  }
}

// get reasons for closing grievances
export const getGrievanceCloseReasons = (category_grievance_id) => {
  return (dispatch, getState) => {
    dispatch({ type: 'DEPT_GRIEVANCE_CLOSE_REASONS_START' })
    axios.get(APIs+'/GetClosureReasonList?grievance_category_id='+category_grievance_id).then(function (response) {
      dispatch({ type: 'DEPT_GRIEVANCE_CLOSE_REASONS_SUCCESS', payload: response.data })
    }).catch(function (error) {
      dispatch({ type: 'DEPT_GRIEVANCE_CLOSE_REASONS_FAILURE', payload: error })
    })
  }
}

// change status from Registered and sent for scrutiny to Inprocess
export const changeToInprocess = (grievanceIdValues) => {
  return (dispatch, getState) => {
    dispatch({ type: 'DEPT_CHANGE_TO_INPROCESS_START' })
    axios.post(APIs+'/SaveGrievanceViewStatusAPI', grievanceIdValues).then(function (response) {
      dispatch({ type: 'DEPT_CHANGE_TO_INPROCESS_SUCCESS', payload: response.data })
    }).catch(function (error) {
      dispatch({ type: 'DEPT_CHANGE_TO_INPROCESS_FAILURE', payload: error })
    })
  }
}

// submit Grievance Close Request
export const submitGrievanceCloseRequest = (closeRequestValues) => {
  return (dispatch, getState) => {
    dispatch({ type: 'DEPT_GRIEVANCE_CLOSE_REQUEST_START' })
    axios.post(APIs+'/SaveClosedGrievancesAPI', closeRequestValues).then(function (response) {
      dispatch({ type: 'DEPT_GRIEVANCE_CLOSE_REQUEST_SUCCESS', payload: response.data })
    }).catch(function (error) {
      dispatch({ type: 'DEPT_GRIEVANCE_CLOSE_REQUEST_FAILURE', payload: error })
    })
  }
}

// set grievancesLoadSuccess to initial state
export const setGrievancesLoadSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPT_SET_IS_GRIEVANCES_SUCCESS' })
    }
}

// set grievancesLoadSuccess to initial state
export const setGrievancesItemLoadSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPT_SET_GRIEVANCES_ITEM_SUCCESS' })
    }
}

// set changeToInprocessSuccess to initial state
export const setChangeToInprocessSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPT_SET_CHANGE_TO_INPROCESS_SUCCESS' })
    }
}

// set isGrievancesSubmitSuccess to initial state
export const setGrievancesSubmitSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPT_SET_GRIEVANCES_SUBMIT_SUCCESS' })
    }
}

// set grievanceListLoadError to initial state
export const setGrievanceListLoadError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPT_SET_GRIEVANCES_LIST_LOAD_ERROR' })
    }
}

// set grievanceReasonsLoadError to initial state
export const setGrievanceReasonsLoadError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPT_SET_GRIEVANCES_REASON_LOAD_ERROR' })
    }
}

// set grievanceItemLoadError to initial state
export const setGrievanceItemLoadError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPT_SET_GRIEVANCES_ITEM_LOAD_ERROR' })
    }
}

// set changeToInprocessError to initial state
export const setChangeToInprocessError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPT_SET_CHANGE_TO_INPROCESS_ERROR' })
    }
}

// set grievanceSubmitError to initial state
export const setGrievanceSubmitError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPT_SET_GRIEVANCES_SUBMIT_ERROR' })
    }
}

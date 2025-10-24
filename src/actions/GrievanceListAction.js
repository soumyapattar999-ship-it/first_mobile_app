import axios from 'axios'
import {APIs} from '../constants/API_Constants';

// get Grievance List for registered Citizen
export const getGrievanceList = (registrationId) => {
  return (dispatch, getState) => {
    dispatch({ type: 'GRIEVANCE_LIST_START' })
    axios.get(APIs+'/GetGrievances?RegisterID='+registrationId).then(function (response) {
      dispatch({ type: 'GRIEVANCE_LIST_SUCCESS', payload: response.data })
    }).catch(function (error) {
      dispatch({ type: 'GRIEVANCE_LIST_FAILURE', payload: error })
    })
  }
}

// set grievancesLoadSuccess to initial state
export const setGrievancesLoadSuccess = () => {
  return (dispatch, getState) => {
    dispatch({ type: 'SET_IS_GRIEVANCES_SUCCESS' });
  };
};


// set grievanceListLoadError to initial state
export const setGrievanceListLoadError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_GRIEVANCES_LIST_LOAD_ERROR' })
    }
}

// get Grievance List for registered Citizen
export const getGrievanceDocList = (grievanceId) => {
  return (dispatch, getState) => {
    dispatch({ type: 'GRIEVANCE_DOC_LIST_START' })
    axios.get(APIs+'/WebAPIGetgrievancesDocuments?_grievance_id='+grievanceId).then(function (response) {
      dispatch({ type: 'GRIEVANCE_DOC_LIST_SUCCESS', payload: response.data })
    }).catch(function (error) {
      dispatch({ type: 'GRIEVANCE_DOC_LIST_FAILURE', payload: error })
    })
  }
}

// set grievancesLoadSuccess to initial state
export const setGrievancesDocLoadSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_GRIEVANCES_DOC_SUCCESS' })
    }
}

// set grievanceListLoadError to initial state
export const setGrievanceDocListLoadError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_GRIEVANCES_DOC_LIST_LOAD_ERROR' })
    }
}

// get uploaded file
export const getFileToView = (filePath) => {
  console.log("filepath",filePath)
  return (dispatch, getState) => {
    dispatch({ type: 'DOWNLOAD_FILE_START' })
    axios.get(APIs+'/WebAPIFileDownload?fileName='+filePath).then(function (response) {
      dispatch({ type: 'DOWNLOAD_FILE_SUCCESS', payload: response.data })
    }).catch(function (error) {
      dispatch({ type: 'DOWNLOAD_FILE_FAILURE', payload: error })
    })
  }
}

// set grievancesLoadSuccess to initial state
export const setisgrievanceFileLoadSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_DOWNLOAD_FILE_SUCCESS' })
    }
}

// set grievanceListLoadError to initial state
export const setgrievanceFileLoadError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_DOWNLOAD_FILE_ERROR' })
    }
}

import axios from 'axios'
import {APIs} from '../constants/API_Constants';

export const getDepartmentList = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'DEPARTMENT_LOAD_START' })
       
        axios.get(APIs+'/WebAPIGetDepartmentByPostCategoryMapping_Bll').then(function (response) {
            dispatch({ type: 'DEPARTMENT_LOAD_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'DEPARTMENT_LOAD_FAILURE', payload: error })
        })
    }
}

export const getCategoryList = (selectedDepartment) => {
    return (dispatch, getState) => {
        dispatch({ type: 'CATEGORY_LOAD_START' })
        
        axios.get(APIs+'/WebAPIGetCategoryByPostCategoryMapping_Bll?_deptId='+selectedDepartment).then(function (response) {
            dispatch({ type: 'CATEGORY_LOAD_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'CATEGORY_LOAD_FAILURE', payload: error })
        })
    }
}

export const getSubCategory1List = (selectedCategory) => {
    return (dispatch, getState) => {
        dispatch({ type: 'SUBCATEGORY1_LOAD_START' })
      
        axios.get(APIs+'/WebAPIGetSubCategory_1_ForGrievanceCreation?_category='+selectedCategory).then(function (response) {
          dispatch({ type: 'SUBCATEGORY1_LOAD_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'SUBCATEGORY1_LOAD_FAILURE', payload: error })
        })
    }
}

export const getOfficerList = (selectedDepartmentId, selectedCategoryId,selectedSubCategory1Id,
    selectedSubCategory2Id,selectedSubCategory3Id,selectedSubCategory4Id,selectedDistrict) => {
    return (dispatch, getState) => {
        dispatch({ type: 'OFFICER_LOAD_START' })
      
        axios.get(APIs+'/WebAPIGetIsGreivanceDirectAssign?department_id='+selectedDepartmentId+'&category_id='+selectedCategoryId+'&subcateg1_id='+selectedSubCategory1Id+'&subcateg2_id='+selectedSubCategory2Id+'&subcateg3_id='+selectedSubCategory3Id+'&subcateg4_id='+selectedSubCategory4Id+'&District='+selectedDistrict).then(function (response) {
          dispatch({ type: 'OFFICER_LOAD_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'OFFICER_LOAD_FAILURE', payload: error })
        })
    }
}

export const getSubCategory2List = (selectedSubCategory1) => {
    return (dispatch, getState) => {
        dispatch({ type: 'SUBCATEGORY2_LOAD_START' })
        axios.get(APIs+'/WebAPIGetSubCategory_2_ByPostCategoryMapping_Bll?_subcategory_1='+selectedSubCategory1).then(function (response) {
          dispatch({ type: 'SUBCATEGORY2_LOAD_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'SUBCATEGORY2_LOAD_FAILURE', payload: error })
        })
    }
}

export const getSubCategory3List = (selectedSubCategory2) => {
    return (dispatch, getState) => {
        dispatch({ type: 'SUBCATEGORY3_LOAD_START' })
        axios.get(APIs+'/WebAPIGetSubCategory_3_ByPostCategoryMapping_Bll?_subcategory_2='+selectedSubCategory2).then(function (response) {
            dispatch({ type: 'SUBCATEGORY3_LOAD_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'SUBCATEGORY3_LOAD_FAILURE', payload: error })
        })
    }
}

export const getSubCategory4List = (selectedSubCategory3) => {
    return (dispatch, getState) => {
        dispatch({ type: 'SUBCATEGORY4_LOAD_START' })
        axios.get(APIs+'/WebAPIGetSubCategory_4_ByPostCategoryMapping_Bll?_subcategory_3='+selectedSubCategory3).then(function (response) {
          dispatch({ type: 'SUBCATEGORY4_LOAD_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'SUBCATEGORY4_LOAD_FAILURE', payload: error })
        })
    }
}

export const getKeywordSearchResult = (keyword) => {
    return (dispatch, getState) => {
        dispatch({ type: 'SEARCH_KEYWORD_START' })
        axios.get(APIs+'/GetCategoryKeywordSearch?category_name='+keyword).then(function (response) {
            dispatch({ type: 'SEARCH_KEYWORD_SUCCESS', payload: response.data })
        }).catch(function (error) {
            dispatch({ type: 'SEARCH_KEYWORD_FAILURE', payload: error })
        })
    }
}

export const submitGrievance = (grievanceValues) => {
    return (dispatch, getState) => {
       
        dispatch({ type: 'SUBMIT_GRIEVANCE_START' })
        axios.post(APIs+'/PostSaveGrievance',grievanceValues).then(function (response) {
            dispatch({ type: 'SUBMIT_GRIEVANCE_SUCCESS', payload: response.data })
            console.log("response.data",response.data)
        }).catch(function (error) {
          dispatch({ type: 'SUBMIT_GRIEVANCE_FAILURE', payload: error })
        })
    }
}

export const setisGrievanceSubmitSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_GRIEVANCE_SUCCESS' 
        })

    }
}

export const setGrievanceSubmitError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_GRIEVANCE_SUBMIT_ERROR' })
    }
}

export const setResetGrievanceSubmit = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'RESET_SUBMIT_GRIEVANCE' })
    }
}

export const uploadFileToGrievance = (uploadFilesValues) => {
    return (dispatch, getState) => {
        dispatch({ type: 'FILE_UPLOAD_START' })
        axios.post(APIs+'/UploadFiles',uploadFilesValues).then(function (response) {
            dispatch({ type: 'FILE_UPLOAD_SUCCESS', payload: response.data })
        }).catch(function (error) {
          dispatch({ type: 'FILE_UPLOAD_FAILURE', payload: error })
        })
    }
}

export const setisFileUploadSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_FILE_UPLOAD_SUCCESS' })
    }
}

export const setfileUploadError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_FILE_UPLOAD_ERROR' })
    }
}

export const clearCategoryList = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'CLEAR_CATEGORY_LIST' })
    }
}

export const clearSubCategory1List = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'CLEAR_SUBCATEGORY1_LIST' })
    }
}

export const clearChooseOfficerList = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'CLEAR_OFFICER_LIST' })
    }
}


export const clearSubCategory2List = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'CLEAR_SUBCATEGORY2_LIST' })
    }
}

export const clearSubCategory3List = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'CLEAR_SUBCATEGORY3_LIST' })
    }
}


export const clearSubCategory4List = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'CLEAR_SUBCATEGORY4_LIST' })
    }
}

import { combineReducers } from 'redux';

const grievanceSubmitState ={
  isDepartmentLoading: false,
  departmentList:[],

  isCategoryLoading: false,
  categoryList:[],

  isSubCategory1Loading: false,
  subCategory1List:[],

  isOfficerListLoading: false,
  chooseOfficerList:[],

  isSubCategory2Loading: false,
  subCategory2List:[],

  isSubCategory3Loading: false,
  subCategory3List:[],

  isSubCategory4Loading: false,
  subCategory4List:[],

  isKeywordSearching: false,
  keywordSearchResultData:[],

  isGrievanceSubmitting: false,
  isGrievanceSubmitSuccess: false,
  saveGrievanceData:[],
  grievanceSubmitError:'',

  isFileUploading: false,
  isFileUploadSuccess: false,
  fileUploadResponse:'',
  fileUploadError:'',

}
export default grievanceSubmit = (state = grievanceSubmitState, action)=>{
  switch (action.type) {

    //fetch department list
    case 'DEPARTMENT_LOAD_START':
      return Object.assign({}, state, { isDepartmentLoading: true })
    case 'DEPARTMENT_LOAD_SUCCESS':
      return Object.assign({}, state, { departmentList: action.payload, isDepartmentLoading: false })
    case 'DEPARTMENT_LOAD_FAILURE':
      return Object.assign({}, state, { error: action.payload, isDepartmentLoading: false})

    //fetch category list
    case 'CATEGORY_LOAD_START':
      return Object.assign({}, state, { isCategoryLoading: true })
    case 'CATEGORY_LOAD_SUCCESS':
      return Object.assign({}, state, { categoryList: action.payload, isCategoryLoading: false })
    case 'CATEGORY_LOAD_FAILURE':
      return Object.assign({}, state, { error: action.payload, isCategoryLoading: false})


    //fetch officer list
    case 'OFFICER_LOAD_START':
      return Object.assign({}, state, { isOfficerListLoading: true })
    case 'OFFICER_LOAD_SUCCESS':
      return Object.assign({}, state, { chooseOfficerList: action.payload, isOfficerListLoading: false })
    case 'OFFICER_LOAD_FAILURE':
    return Object.assign({}, state, { error: action.payload, isOfficerListLoading: false})


    //fetch sub category 1 list
    case 'SUBCATEGORY1_LOAD_START':
      return Object.assign({}, state, { isSubCategory1Loading: true })
    case 'SUBCATEGORY1_LOAD_SUCCESS':
      return Object.assign({}, state, { subCategory1List: action.payload, isSubCategory1Loading: false })
    case 'SUBCATEGORY1_LOAD_FAILURE':
      return Object.assign({}, state, { error: action.payload, isSubCategory1Loading: false})

    //fetch sub category 2 list
    case 'SUBCATEGORY2_LOAD_START':
      return Object.assign({}, state, { isSubCategory2Loading: true })
    case 'SUBCATEGORY2_LOAD_SUCCESS':
      return Object.assign({}, state, { subCategory2List: action.payload, isSubCategory2Loading: false })
    case 'SUBCATEGORY2_LOAD_FAILURE':
      return Object.assign({}, state, { error: action.payload, isSubCategory2Loading: false})

    //fetch sub category 3 list
    case 'SUBCATEGORY3_LOAD_START':
      return Object.assign({}, state, { isSubCategory3Loading: true })
    case 'SUBCATEGORY3_LOAD_SUCCESS':
      return Object.assign({}, state, { subCategory3List: action.payload, isSubCategory3Loading: false })
    case 'SUBCATEGORY3_LOAD_FAILURE':
      return Object.assign({}, state, { error: action.payload, isSubCategory3Loading: false})

    //fetch sub category 4 list
    case 'SUBCATEGORY4_LOAD_START':
      return Object.assign({}, state, { isSubCategory4Loading: true })
    case 'SUBCATEGORY4_LOAD_SUCCESS':
      return Object.assign({}, state, { subCategory4List: action.payload, isSubCategory4Loading: false })
    case 'SUBCATEGORY4_LOAD_FAILURE':
      return Object.assign({}, state, { error: action.payload, isSubCategory4Loading: false})

      //Submit grievance
      case 'SUBMIT_GRIEVANCE_START':
        return Object.assign({}, state, { isGrievanceSubmitting: true, isGrievanceSubmitSuccess:false })
      case 'SUBMIT_GRIEVANCE_SUCCESS':
        return Object.assign({}, state, { saveGrievanceData: action.payload, isGrievanceSubmitting: false, isGrievanceSubmitSuccess:true })
      case 'SUBMIT_GRIEVANCE_FAILURE':
        return Object.assign({}, state, { grievanceSubmitError: action.payload, isGrievanceSubmitting: false, isGrievanceSubmitSuccess:false})
  //  case 'SET_SUBMIT_GRIEVANCE_SUCCESS':
  //       return Object.assign({}, state, { isGrievanceSubmitSuccess:false })

   case 'RESET_SUBMIT_GRIEVANCE':
        return Object.assign({}, state, { saveGrievanceData:[] })


        //Search keyword
        case 'SEARCH_KEYWORD_START':
          return Object.assign({}, state, { isKeywordSearching: true })
        case 'SEARCH_KEYWORD_SUCCESS':
          return Object.assign({}, state, { keywordSearchResultData: action.payload, isKeywordSearching: false })
        case 'SEARCH_KEYWORD_FAILURE':
          return Object.assign({}, state, { error: action.payload, isKeywordSearching: false})

        //clear list items
        case 'CLEAR_CATEGORY_LIST':
          return Object.assign({}, state, { categoryList: [] })
        case 'CLEAR_SUBCATEGORY1_LIST':
          return Object.assign({}, state, { subCategory1List: [] })
        case 'CLEAR_OFFICER_LIST':
          return Object.assign({}, state, { chooseOfficerList: [] })
        case 'CLEAR_SUBCATEGORY2_LIST':
          return Object.assign({}, state, { subCategory2List: [] })
        case 'CLEAR_SUBCATEGORY3_LIST':
          return Object.assign({}, state, { subCategory3List: [] })
        case 'CLEAR_SUBCATEGORY4_LIST':
          return Object.assign({}, state, { subCategory4List: [] })

          case 'SET_IS_GRIEVANCE_SUCCESS':
            return Object.assign({}, state, { isGrievanceSubmitSuccess: false })

            case 'SET_GRIEVANCE_SUBMIT_ERROR':
              return Object.assign({}, state, { grievanceSubmitError: '' })

              //upload file
        case 'FILE_UPLOAD_START':
          return Object.assign({}, state, { isFileUploading: true, isFileUploadSuccess:false })
        case 'FILE_UPLOAD_SUCCESS':
          return Object.assign({}, state, { fileUploadResponse: action.payload, isFileUploading: false, isFileUploadSuccess:true })
        case 'FILE_UPLOAD_FAILURE':
          return Object.assign({}, state, { fileUploadError: action.payload, isFileUploading: false, isFileUploadSuccess:false})
        case 'SET_IS_FILE_UPLOAD_SUCCESS':
            return Object.assign({}, state, { isFileUploadSuccess: false })
        case 'SET_IS_FILE_UPLOAD_ERROR':
            return Object.assign({}, state, { fileUploadError: '' })

    default:
      return state;
  }
}

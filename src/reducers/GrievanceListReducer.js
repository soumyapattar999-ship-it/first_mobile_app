const grievanceListState ={
  grievanceListData:[],
  isGrievanceListLoading:false,
  isGrievancesLoadSuccess:false,
  grievanceListLoadError:'',

  grievanceDocListData:[],
  isGrievanceDocListLoading:false,
  isGrievancesDocLoadSuccess:false,
  grievanceDocListLoadError:'',

  grievanceFileData:'',
  isgrievanceFileLoading:false,
  isgrievanceFileLoadSuccess:false,
  grievanceFileLoadError:'',
}

// get Grievance List for registered Citizen
export default grievanceList = (state = grievanceListState, action)=>{
  switch (action.type) {
    case 'GRIEVANCE_LIST_START':
  return Object.assign({}, state, { isGrievanceListLoading: true, isGrievancesLoadSuccess:false})
  case 'GRIEVANCE_LIST_SUCCESS':
   return Object.assign({}, state, { grievanceListData: action.payload, isGrievanceListLoading: false, isGrievancesLoadSuccess:true})
  case 'GRIEVANCE_LIST_FAILURE':
   return Object.assign({}, state, { grievanceListLoadError: action.payload, isGrievanceListLoading: false, isGrievancesLoadSuccess:false})
   case 'SET_IS_GRIEVANCES_SUCCESS':
       return Object.assign({}, state, { isGrievancesLoadSuccess:false })

       case 'SET_GRIEVANCES_LIST_LOAD_ERROR':
           return Object.assign({}, state, { grievanceListLoadError:'' })

   case 'GRIEVANCE_DOC_LIST_START':
     return Object.assign({}, state, { isGrievanceDocListLoading: true, isGrievancesDocLoadSuccess:false})
   case 'GRIEVANCE_DOC_LIST_SUCCESS':
     return Object.assign({}, state, { grievanceDocListData: action.payload, isGrievanceDocListLoading: false, isGrievancesDocLoadSuccess:true})
   case 'GRIEVANCE_DOC_LIST_FAILURE':
     return Object.assign({}, state, { grievanceDocListLoadError: action.payload, isGrievanceDocListLoading: false, isGrievancesDocLoadSuccess:false})
   case 'SET_IS_GRIEVANCES_DOC_SUCCESS':
    return Object.assign({}, state, { isGrievancesDocLoadSuccess:false })
   case 'SET_GRIEVANCES_DOC_LIST_LOAD_ERROR':
    return Object.assign({}, state, { grievanceDocListLoadError:'' })

    case 'DOWNLOAD_FILE_START':
      return Object.assign({}, state, { isgrievanceFileLoading: true, isgrievanceFileLoadSuccess:false})
    case 'DOWNLOAD_FILE_SUCCESS':
      return Object.assign({}, state, { grievanceFileData: action.payload, isgrievanceFileLoading: false, isgrievanceFileLoadSuccess:true})
    case 'DOWNLOAD_FILE_FAILURE':
      return Object.assign({}, state, { grievanceFileLoadError: action.payload, isgrievanceFileLoading: false, isgrievanceFileLoadSuccess:false})
    case 'SET_IS_DOWNLOAD_FILE_SUCCESS':
     return Object.assign({}, state, { isgrievanceFileLoadSuccess:false })
    case 'SET_DOWNLOAD_FILE_ERROR':
     return Object.assign({}, state, { grievanceFileLoadError:'' })

    default:
      return state;
  }
}


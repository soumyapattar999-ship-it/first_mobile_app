const grievanceListState ={
  //initial values for grievance list for logged in officer
  grievanceListData:[],
  isGrievanceListLoading:false,
  isGrievancesLoadSuccess:false,
  grievanceListLoadError:'',
  // initial values for list of reasons to close the grievance
  grievanceReasonsList:[],
  isGrievanceReasonsLoading:false,
  isGrievancesReasonsSuccess:false,
  grievanceReasonsLoadError:'',
  // initial values for grievance details on click of view
  grievanceItemDetailsList:[],
  isGrievanceItemDetailsLoading:false,
  isGrievancesItemSuccess:false,
  grievanceItemLoadError:'',
  //  initial values for change status from 'Registered and sent for scrutiny' to 'in process'
  changeToInprocessData:[],
  changeToInprocessLoading:false,
  changeToInprocessSuccess:false,
  changeToInprocessError:'',
  // initial values for close grievance
  grievanceSubmitData:[],
  isGrievanceSubmitLoading:false,
  isGrievancesSubmitSuccess:false,
  grievanceSubmitError:'',
}

// handle all api calls of grievances in DashboardContainer and GrievanceListContainer
export default deptGrievanceList = (state = grievanceListState, action)=>{
  switch (action.type) {
    //get grievance list for logged in officer
    case 'DEPT_GRIEVANCE_LIST_START':
      return Object.assign({}, state, { isGrievanceListLoading: true, isGrievancesLoadSuccess:false})
    case 'DEPT_GRIEVANCE_LIST_SUCCESS':
      return Object.assign({}, state, { grievanceListData: action.payload, isGrievanceListLoading: false, isGrievancesLoadSuccess:true})
    case 'DEPT_GRIEVANCE_LIST_FAILURE':
      return Object.assign({}, state, { grievanceListLoadError: action.payload, isGrievanceListLoading: false, isGrievancesLoadSuccess:false})
    // list of reasons to close the grievance
    case 'DEPT_GRIEVANCE_CLOSE_REASONS_START':
      return Object.assign({}, state, { isGrievanceReasonsLoading: true, isGrievancesReasonsSuccess:false})
    case 'DEPT_GRIEVANCE_CLOSE_REASONS_SUCCESS':
      return Object.assign({}, state, { grievanceReasonsList: action.payload, isGrievanceReasonsLoading: false, isGrievancesReasonsSuccess:true})
    case 'DEPT_GRIEVANCE_CLOSE_REASONS_FAILURE':
      return Object.assign({}, state, { grievanceReasonsLoadError: action.payload, isGrievanceReasonsLoading: false, isGrievancesReasonsSuccess:false})
    //grievance details on click of view
    case 'DEPT_GRIEVANCE_ITEM_DETAILS_START':
      return Object.assign({}, state, { isGrievanceItemDetailsLoading: true, isGrievancesItemSuccess:false})
    case 'DEPT_GRIEVANCE_ITEM_DETAILS_SUCCESS':
      return Object.assign({}, state, { grievanceItemDetailsList: action.payload, isGrievanceItemDetailsLoading: false, isGrievancesItemSuccess:true})
    case 'DEPT_GRIEVANCE_ITEM_DETAILS_FAILURE':
      return Object.assign({}, state, { grievanceItemLoadError: action.payload, isGrievanceItemDetailsLoading: false, isGrievancesItemSuccess:false})
    //change status from 'Registered and sent for scrutiny' to 'in process'
    case 'DEPT_CHANGE_TO_INPROCESS_START':
      return Object.assign({}, state, { changeToInprocessLoading: true, changeToInprocessSuccess:false})
    case 'DEPT_CHANGE_TO_INPROCESS_SUCCESS':
      return Object.assign({}, state, { changeToInprocessData: action.payload, changeToInprocessLoading: false, changeToInprocessSuccess:true})
    case 'DEPT_CHANGE_TO_INPROCESS_FAILURE':
        return Object.assign({}, state, { changeToInprocessError: action.payload, changeToInprocessLoading: false, changeToInprocessSuccess:false})
    // initial values for close grievance
    case 'DEPT_GRIEVANCE_CLOSE_REQUEST_START':
      return Object.assign({}, state, { isGrievanceSubmitLoading: true, isGrievancesSubmitSuccess:false})
    case 'DEPT_GRIEVANCE_CLOSE_REQUEST_SUCCESS':
      return Object.assign({}, state, { grievanceSubmitData: action.payload, isGrievanceSubmitLoading: false, isGrievancesSubmitSuccess:true})
    case 'DEPT_GRIEVANCE_CLOSE_REQUEST_FAILURE ':
      return Object.assign({}, state, { grievanceSubmitError: action.payload, isGrievanceSubmitLoading: false, isGrievancesSubmitSuccess:false})

    case 'DEPT_SET_IS_GRIEVANCES_SUCCESS':
      return Object.assign({}, state, { isGrievancesLoadSuccess:false })

    case 'DEPT_SET_CHANGE_TO_INPROCESS_SUCCESS':
      return Object.assign({}, state, { changeToInprocessSuccess:false })

    case 'DEPT_SET_GRIEVANCES_REASON_SUCCESS':
      return Object.assign({}, state, { isGrievancesReasonsSuccess:false })

    case 'DEPT_SET_GRIEVANCES_ITEM_SUCCESS':
      return Object.assign({}, state, { isGrievancesItemSuccess:false })

    case 'DEPT_SET_GRIEVANCES_SUBMIT_SUCCESS':
      return Object.assign({}, state, { isGrievancesSubmitSuccess:false })

    case 'DEPT_SET_GRIEVANCES_LIST_LOAD_ERROR':
      return Object.assign({}, state, { grievanceListLoadError:'' })

    case 'DEPT_SET_GRIEVANCES_REASON_LOAD_ERROR':
      return Object.assign({}, state, { grievanceReasonsLoadError:'' })

    case 'DEPT_SET_GRIEVANCES_ITEM_LOAD_ERROR':
      return Object.assign({}, state, { grievanceItemLoadError:'' })

    case 'DEPT_SET_CHANGE_TO_INPROCESS_ERROR':
      return Object.assign({}, state, { changeToInprocessError:'' })

    case 'DEPT_SET_GRIEVANCES_SUBMIT_ERROR':
      return Object.assign({}, state, { grievanceSubmitError:'' })

    default:
      return state;
  }
}

const deRegisterState ={
    deRegisterData:[],
    isDeRegisterLoading:false,
    isDeRegisterLoadSuccess:false,
    DeRegisterLoadError:'',
  
  }

  // get Grievance List for registered Citizen
export default deRegister= (state = deRegisterState, action)=>{
    switch (action.type) {
      case 'DEREGISTER_LIST_START':
    return Object.assign({}, state, { isDeRegisterLoading: true, isDeRegisterLoadSuccess:false})
    case 'DEREGISTER_LIST_SUCCESS':
     return Object.assign({}, state, { deRegisterData: action.payload, isDeRegisterLoading: false, isDeRegisterLoadSuccess:true})
    case 'DEREGISTER_LIST_FAILURE':
     return Object.assign({}, state, { DeRegisterLoadError: action.payload, isDeRegisterLoading: false, isDeRegisterLoadSuccess:false})
     case 'SET_IS_DEREGISTER_SUCCESS':
         return Object.assign({}, state, { isDeRegisterLoadSuccess:false })
  
         case 'SET_DEREGISTER_LIST_LOAD_ERROR':
             return Object.assign({}, state, { DeRegisterLoadError:'' })
  
  
      default:
        return state;
    }
  }
  
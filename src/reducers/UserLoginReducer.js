const loginState ={
  //initial values for officer login
  deptUserLoginModel:[],
  isDeptLogingIn:false,
  isDeptLoginSuccess:false,
  deptLoginError:'',
}

// user login
export default deptLogin = (state = loginState, action)=>{
  switch (action.type) {
    case 'DEPT_LOGIN_START':
      return Object.assign({}, state, { isDeptLogingIn: true, isDeptLoginSuccess: false })
    case 'DEPT_LOGIN_SUCCESS':
      return Object.assign({}, state, { deptUserLoginModel: action.payload, isDeptLogingIn: false, isDeptLoginSuccess:true })
    case 'DEPT_LOGIN_FAILURE':
      return Object.assign({}, state, { deptLoginError: action.payload, isDeptLogingIn: false, isDeptLoginSuccess:false })

    case 'SET_IS_DEPT_LOGIN_SUCCESS':
      return Object.assign({}, state, { isDeptLoginSuccess:false })

    case 'SET_DEPT_LOGIN_ERROR':
      return Object.assign({}, state, { deptLoginError:'' })
    default:
      return state;
  }
}



const loginState ={
  //initial values for officer login
  userLoginModel:[],
  isLogingIn:false,
  isLoginSuccess:false,
  loginError:'',
}

// user login
export default login = (state = loginState, action)=>{
  switch (action.type) {
    case 'LOGIN_START':
      return Object.assign({}, state, { isLogingIn: true, isLoginSuccess: false })
    case 'LOGIN_SUCCESS':
      return Object.assign({}, state, { userLoginModel: action.payload, isLogingIn: false, isLoginSuccess:true })
    case 'LOGIN_FAILURE':
      return Object.assign({}, state, { loginError: action.payload, isLogingIn: false, isLoginSuccess:false })

    case 'SET_IS_LOGIN_SUCCESS':
      return Object.assign({}, state, { isLoginSuccess:false })

    case 'SET_LOGIN_ERROR':
      return Object.assign({}, state, { loginError:'' })
    default:
      return state;
  }
}

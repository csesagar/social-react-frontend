import * as userActions from './user.actions';
export const userFeatureKey = 'user-info';


let initialState = {
    loading : false,
    user : {} ,
    isAuthenticated : false,
    token : '',
    errorMessage : ''
};

export const reducer = (state = initialState, action) => {
    switch (action.type) {
        // register User
        case userActions.REGISTER_USER_REQUEST:
            return {
                ...state,
                loading : true
            };
        case userActions.REGISTER_USER_SUCCESS:
            return {
                ...state,
                loading : false
            };
        case userActions.REGISTER_USER_FAILURE:
            return {
                ...state,
                loading : false,
                errorMessage : action.payload.error
            };
        // Login User
        case userActions.LOGIN_USER_REQUEST:
            return {
                ...state,
                loading : true
            };
        case userActions.LOGIN_USER_SUCCESS:
            // store the token in local storage at client
            // let storageKey  = process.env.REACT_APP_STORAGE_KEY;
            // if(storageKey){
            //     sessionStorage.setItem(storageKey, action.payload.token);
            // }
            localStorage.setItem('react-social-token', action.payload.token);
            return {
                ...state,
                loading : false,
                token :  action.payload.token,
                isAuthenticated : true
            };
        case userActions.LOGIN_USER_FAILURE:
            localStorage.removeItem('react-social-token');
            return {
                ...state,
                loading : false,
                token : '',
                isAuthenticated : false,
                errorMessage : action.payload.error
            };
        // GET USER Info
        case userActions.GET_USER_INFO_REQUEST:
            return {
                ...state,
                loading : true
            };
        case userActions.GET_USER_INFO_SUCCESS:
            return {
                ...state,
                loading : false,
                user : action.payload.user,
                isAuthenticated : true
            };
        case userActions.GET_USER_INFO_FAILURE:
            return {
                ...state,
                loading : false,
                user : {},
                isAuthenticated : false
            };
         // Logout User
        case userActions.LOGOUT_USER:
             localStorage.removeItem('react-social-token');
            return {
                ...state,
                loading : false,
                isAuthenticated : false,
                token : '',
                user : {}
            }
        default: return state;
    }
};
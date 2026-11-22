import axios from 'axios';
import * as UserUtil from "../../authUtil/UserUtil";
import * as AuthUtill from "../../authUtil/AuthUtil";
import * as profileActions from '../profiles/profile.actions';
import * as alertActions from '../../redux/alerts/alert.actions';

export const REGISTER_USER_REQUEST = 'REGISTER_USER_REQUEST';
export const REGISTER_USER_SUCCESS = 'REGISTER_USER_SUCCESS';
export const REGISTER_USER_FAILURE = 'REGISTER_USER_FAILURE';

export const LOGIN_USER_REQUEST = 'LOGIN_USER_REQUEST';
export const LOGIN_USER_SUCCESS = 'LOGIN_USER_SUCCESS';
export const LOGIN_USER_FAILURE = 'LOGIN_USER_FAILURE';

export const GET_USER_INFO_REQUEST = 'GET_USER_INFO_REQUEST';
export const GET_USER_INFO_SUCCESS = 'GET_USER_INFO_SUCCESS';
export const GET_USER_INFO_FAILURE = 'GET_USER_INFO_FAILURE';

export const LOGOUT_USER = 'LOGOUT_USER';

export const registerUser = (user, history ) => {
    return async (dispatch) => {
        try {
            dispatch({type : REGISTER_USER_REQUEST});
            let dataURL = `/api/users/register`;
            let response = await axios.post(dataURL, user);
            dispatch({
                type : REGISTER_USER_SUCCESS,
                payload : {
                    msg : response.data
                }
            });
            // TODO create an alert to display success message
            dispatch(alertActions.setAlert(response.data.msg , 'success'));
            // redirect to login Page
            // history.push('/users/login');
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : REGISTER_USER_FAILURE,
                payload : {
                    error : error
                }
            });
            // display error alerts
            // let errorList= error.response.data.errors;
            // errorList.forEach(error => {
            //     dispatch(alertActions.setAlert(error.msg , 'danger'));
            // });
        }
    };
};

export const loginUser = (user, history) => {
    return async (dispatch) => {
        try {
            dispatch({type : LOGIN_USER_REQUEST});
            let dataURL = `/api/users/login`;
            let response = await axios.post(dataURL, user);
            dispatch({
                type : LOGIN_USER_SUCCESS,
                payload : {
                    token : response.data.token
                }
            });
            // TODO create an alert to display success message
            dispatch(alertActions.setAlert(response.data.msg , 'success'));
            dispatch(getUserInfo()); // get the user Info
            // redirect to Dashboard Page
            // history.push('/profiles/dashboard'); 
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : LOGIN_USER_FAILURE,
                payload : {
                    error : error
                }
            });
            // display error alerts
            let errorList= error.response.data.errors;
            errorList.forEach(error => {
                dispatch(alertActions.setAlert(error.msg , 'danger'));
            });
        }
    };
};

// getUserInfo - PRIVATE
export const getUserInfo = () => {
    return async (dispatch) => {
        try {
           if(UserUtil.isLoggedIn()){
            let token = UserUtil.getToken();
            AuthUtill.setAuthToken(token); // set the token in axios header
            dispatch({type : GET_USER_INFO_REQUEST});
            let dataURL = `/api/users/me`;
            let response = await axios.get(dataURL);
            dispatch({
                type : GET_USER_INFO_SUCCESS,
                payload : {
                        user : response.data.user
                    } 
            });
           }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : GET_USER_INFO_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

export const logOutUser = () =>{

     return async (dispatch) => {
        try {
             dispatch({
                type : LOGOUT_USER,
             })
             dispatch(profileActions.clearProfile())
        }
        catch (error) {
            console.error(error);
          
        }
    };
}
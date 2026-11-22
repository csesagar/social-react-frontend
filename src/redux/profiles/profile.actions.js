import axios from 'axios';
import * as UserUtil from "../../authUtil/UserUtil";
import * as AuthUtil from "../../authUtil/AuthUtil";
import * as alertActions from '../alerts/alert.actions';

export const GET_MY_PROFILE_REQUEST  =  'GET_MY_PROFILE_REQUEST';
export const GET_MY_PROFILE_SUCCESS  =  'GET_MY_PROFILE_SUCCESS';
export const GET_MY_PROFILE_FAILURE  =  'GET_MY_PROFILE_FAILURE';

export const DELETE_EXPERIENCE_REQUEST = 'DELETE_EXPERIENCE_REQUEST';
export const DELETE_EXPERIENCE_SUCCESS = 'DELETE_EXPERIENCE_SUCCESS';
export const DELETE_EXPERIENCE_FAILURE = 'DELETE_EXPERIENCE_FAILURE';

export const DELETE_EDUCATION_REQUEST = 'DELETE_EDUCATION_REQUEST';
export const DELETE_EDUCATION_SUCCESS = 'DELETE_EDUCATION_SUCCESS';
export const DELETE_EDUCATION_FAILURE = 'DELETE_EDUCATION_FAILURE';

export const CREATE_PROFILE_REQUEST = 'CREATE_PROFILE_REQUEST';
export const CREATE_PROFILE_SUCCESS = 'CREATE_PROFILE_SUCCESS';
export const CREATE_PROFILE_FAILURE = 'CREATE_PROFILE_FAILURE';

export const UPDATE_PROFILE_REQUEST = 'UPDATE_PROFILE_REQUEST';
export const UPDATE_PROFILE_SUCCESS = 'UPDATE_PROFILE_SUCCESS';
export const UPDATE_PROFILE_FAILURE = 'UPDATE_PROFILE_FAILURE';

export const ADD_EDUCATION_REQUEST = 'ADD_EDUCATION_REQUEST';
export const ADD_EDUCATION_SUCCESS = 'ADD_EDUCATION_SUCCESS';
export const ADD_EDUCATION_FAILURE = 'ADD_EDUCATION_FAILURE';

export const ADD_EXPERIENCE_REQUEST = 'ADD_EXPERIENCE_REQUEST';
export const ADD_EXPERIENCE_SUCCESS = 'ADD_EXPERIENCE_SUCCESS';
export const ADD_EXPERIENCE_FAILURE = 'ADD_EXPERIENCE_FAILURE';

export const CLEAR_PROFILE = 'CLEAR_PROFILE';

// get my Profile - PRIVATE
export const getMyProfile = () => {
    return async (dispatch) => {
        try {
            dispatch({type : GET_MY_PROFILE_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/profiles/me`;
                let response = await axios.get(dataURL);
                dispatch({
                    type : GET_MY_PROFILE_SUCCESS,
                    payload : {
                        profile : response.data.profile
                    }
                });
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : GET_MY_PROFILE_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

export const clearProfile = () => {
    return async (dispatch) => {
        try {
            dispatch({
                type : CLEAR_PROFILE
            });
        }
        catch (error) {
            console.error(error);
        }
    };
};

// // Delete Experience - PRIVATE
export const deleteExperience = (expId) => {
    return async (dispatch) => {
        try {
            dispatch({type : DELETE_EXPERIENCE_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/profiles/experience/${expId}`;
                let response = await axios.delete(dataURL);
                dispatch({
                    type : DELETE_EXPERIENCE_SUCCESS,
                    payload : {
                        profile : response.data.profile
                    }
                });
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : DELETE_EXPERIENCE_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// // Delete Education - PRIVATE
export const deleteEducation = (eduId) => {
    return async (dispatch) => {
        try {
            dispatch({type : DELETE_EDUCATION_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/profiles/education/${eduId}`;
                let response = await axios.delete(dataURL);
                dispatch({
                    type : DELETE_EDUCATION_SUCCESS,
                    payload : {
                        profile : response.data.profile
                    }
                });
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : DELETE_EDUCATION_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// Create Profile - PRIVATE
export const createProfile = (profile) => {
    return async (dispatch) => {
        try {
            dispatch({type : CREATE_PROFILE_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/profiles/`;
                let response = await axios.post(dataURL, profile);
                dispatch({
                    type : CREATE_PROFILE_SUCCESS,
                    payload : {
                        profile : response.data.profile
                    }
                });
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : CREATE_PROFILE_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// Update Profile - PRIVATE
export const updateProfile = (profile) => {
    return async (dispatch) => {
        try {
            dispatch({type : UPDATE_PROFILE_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/profiles/`;
                let response = await axios.put(dataURL, profile);
                dispatch({
                    type : UPDATE_PROFILE_SUCCESS,
                    payload : {
                        profile : response.data.profile
                    }
                });
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : UPDATE_PROFILE_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// add Education - PRIVATE
export const addEducation = (education) => {
    return async (dispatch) => {
        try {
            dispatch({type : ADD_EDUCATION_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/profiles/education`;
                let response = await axios.put(dataURL, education);
                dispatch({
                    type : ADD_EDUCATION_SUCCESS,
                    payload : {
                        profile : response.data.profile
                    }
                });
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : ADD_EDUCATION_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// add Experience - PRIVATE
export const addExperience = (experience) => {
    return async (dispatch) => {
        try {
            dispatch({type : ADD_EXPERIENCE_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/profiles/experience`;
                let response = await axios.put(dataURL, experience);
                dispatch({
                    type : ADD_EXPERIENCE_SUCCESS,
                    payload : {
                        profile : response.data.profile
                    }
                });
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : ADD_EXPERIENCE_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

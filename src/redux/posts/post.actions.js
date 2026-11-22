import axios from 'axios';
import * as UserUtil from "../../authUtil/UserUtil";
import  * as AuthUtil from "../../authUtil/AuthUtil";
import * as alertActions from '../../redux/alerts/alert.actions';

export const CREATE_POST_REQUEST = 'CREATE_POST_REQUEST';
export const CREATE_POST_SUCCESS = 'CREATE_POST_SUCCESS';
export const CREATE_POST_FAILURE = 'CREATE_POST_FAILURE';

export const GET_ALL_POSTS_REQUEST = 'GET_ALL_POSTS_REQUEST';
export const GET_ALL_POSTS_SUCCESS = 'GET_ALL_POSTS_SUCCESS';
export const GET_ALL_POSTS_FAILURE = 'GET_ALL_POSTS_FAILURE';

export const LIKE_POST_REQUEST = 'LIKE_POST_REQUEST';
export const LIKE_POST_SUCCESS = 'LIKE_POST_SUCCESS';
export const LIKE_POST_FAILURE = 'LIKE_POST_FAILURE';

export const DISLIKE_POST_REQUEST = 'DISLIKE_POST_REQUEST';
export const DISLIKE_POST_SUCCESS = 'DISLIKE_POST_SUCCESS';
export const DISLIKE_POST_FAILURE = 'DISLIKE_POST_FAILURE';

export const DELETE_POST_REQUEST = 'DELETE_POST_REQUEST';
export const DELETE_POST_SUCCESS = 'DELETE_POST_SUCCESS';
export const DELETE_POST_FAILURE = 'DELETE_POST_FAILURE';

export const GET_POST_REQUEST = 'GET_POST_REQUEST';
export const GET_POST_SUCCESS = 'GET_POST_SUCCESS';
export const GET_POST_FAILURE = 'GET_POST_FAILURE';

export const CREATE_COMMENT_REQUEST = 'CREATE_COMMENT_REQUEST';
export const CREATE_COMMENT_SUCCESS = 'CREATE_COMMENT_SUCCESS';
export const CREATE_COMMENT_FAILURE = 'CREATE_COMMENT_FAILURE';

export const DELETE_COMMENT_REQUEST = 'DELETE_COMMENT_REQUEST';
export const DELETE_COMMENT_SUCCESS = 'DELETE_COMMENT_SUCCESS';
export const DELETE_COMMENT_FAILURE = 'DELETE_COMMENT_FAILURE';

// Create Post - PRIVATE
export const createPost = (post) => {
    return async (dispatch) => {
        try {
            dispatch({type : CREATE_POST_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/posts/`;
                let response = await axios.post(dataURL, post);
                dispatch({
                    type : CREATE_POST_SUCCESS,
                    payload : {
                        post : response.data.post
                    }
                });
                console.log(response.data);
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : CREATE_POST_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// Get All Posts - PRIVATE
export const getAllPosts = () => {
    return async (dispatch) => {
        try {
            dispatch({type : GET_ALL_POSTS_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/posts/`;
                let response = await axios.get(dataURL);
                dispatch({
                    type : GET_ALL_POSTS_SUCCESS,
                    payload : {
                        posts : response.data.posts
                    }
                });
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : GET_ALL_POSTS_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// Like a Post - PRIVATE
export const likePost = (postId) => {
    return async (dispatch) => {
        try {
            dispatch({type : LIKE_POST_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/posts/like/${postId}`;
                let response = await axios.put(dataURL, postId);
                dispatch({
                    type : LIKE_POST_SUCCESS,
                    payload : {
                        post : response.data.post
                    }
                });
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : LIKE_POST_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// DisLike a Post - PRIVATE
export const disLikePost = (postId) => {
    return async (dispatch) => {
        try {
            dispatch({type : DISLIKE_POST_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/posts/unlike/${postId}`;
                let response = await axios.put(dataURL, postId);
                dispatch({
                    type : DISLIKE_POST_SUCCESS,
                    payload : {
                        post : response.data.post
                    }
                });
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : DISLIKE_POST_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// Delete a Post - PRIVATE
export const deletePost = (postId) => {
    return async (dispatch) => {
        try {
            dispatch({type : DELETE_POST_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/posts/${postId}`;
                let response = await axios.delete(dataURL);
                dispatch({
                    type : DELETE_POST_SUCCESS,
                    payload : {
                        post : response.data.post
                    }
                });
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : DELETE_POST_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// Get a Post - PRIVATE
export const getPost = (postId) => {
    return async (dispatch) => {
        try {
            dispatch({type : GET_POST_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/posts/${postId}`;
                let response = await axios.get(dataURL);
                dispatch({
                    type : GET_POST_SUCCESS,
                    payload : {
                        post : response.data.post
                    }
                });
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : GET_POST_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// Create Comment to a Post - PRIVATE
export const createComment = (postId, comment ) => {
    return async (dispatch) => {
        try {
            dispatch({type : CREATE_COMMENT_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/posts/comment/${postId}`;
                let response = await axios.post(dataURL, comment);
                dispatch({
                    type : CREATE_COMMENT_SUCCESS,
                    payload : {
                        post : response.data.post
                    }
                });
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : CREATE_COMMENT_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};

// Delete a Comment - PRIVATE
export const deleteComment = (postId, commentId) => {
    return async (dispatch) => {
        try {
            dispatch({type : DELETE_COMMENT_REQUEST});
            let storageKey = UserUtil.getToken();
            if(storageKey){
                AuthUtil.setAuthToken(storageKey);
                let dataURL = `/api/posts/comment/${postId}/${commentId}`;
                let response = await axios.delete(dataURL);
                dispatch({
                    type : DELETE_COMMENT_SUCCESS,
                    payload : {
                        post : response.data.post
                    }
                });
                dispatch(alertActions.setAlert(response.data.msg , 'success'));
            }
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : DELETE_COMMENT_FAILURE,
                payload : {
                    error : error
                }
            });
        }
    };
};
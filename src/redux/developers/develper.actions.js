import axios from 'axios';

export const GET_ALL_DEVELOPERS_REQUEST = 'GET_ALL_DEVELOPERS_REQUEST'
export const GET_ALL_DEVELOPERS_SUCCESS = 'GET_ALL_DEVELOPERS_SUCCESS'
export const GET_ALL_DEVELOPERS_FAILURE = 'GET_ALL_DEVELOPERS_FAILURE'

export const GET_DEVELOPER_REQUEST = 'GET_DEVELOPER_REQUEST'
export const GET_DEVELOPER_SUCCESS = 'GET_DEVELOPER_SUCCESS'
export const GET_DEVELOPER_FAILURE = 'GET_DEVELOPER_FAILURE'

export const getAllDevelopers = () => {
    return async (dispatch) => {
        try {
            dispatch({type : GET_ALL_DEVELOPERS_REQUEST});
            // let dataURL = `${process.env.REACT_APP_EXPRESS_SERVER_URL}/api/profiles/all`;
            let dataURL = '/api/profiles/all';
            let response = await axios.get(dataURL);
            dispatch({
                type : GET_ALL_DEVELOPERS_SUCCESS,
                payload : {
                    profiles : response.data.profiles
                }
            });
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : GET_ALL_DEVELOPERS_FAILURE,
                payload : {
                    error : error
                }
            })
        }
    };
};

export const getDeveloper = (profileId) => {
    return async (dispatch) => {
        try {
            dispatch({type : GET_DEVELOPER_REQUEST});
            // let dataURL = `${process.env.REACT_APP_EXPRESS_SERVER_URL}/api/profiles/${profileId}`;
            let dataURL = `/api/profiles/${profileId}`;
            let response = await axios.get(dataURL);
            dispatch({
                type : GET_DEVELOPER_SUCCESS,
                payload : {
                    profile : response.data.profile
                }
            });
        }
        catch (error) {
            console.error(error);
            dispatch({
                type : GET_DEVELOPER_FAILURE,
                payload : {
                    error : error
                }
            })
        }
    };
};
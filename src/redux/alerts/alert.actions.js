import { v4 } from "uuid";

export const SET_ALERT = "SET_ALERT";
export const REMOVE_ALERT = "REMOVE_ALERT";

export const setAlert = (message, color) => {
  let id = v4();
  return (dispatch) => {
    try {
      dispatch({
        type: SET_ALERT,
        payload: {
          id: id,
          message: message,
          color: color,
        },
      });
      setTimeout(() => {
        dispatch(removeAlert(id));
      }, 3000);
    } catch (error) {
      console.error(error);
    }
  };
};

export const removeAlert = (id) => {
  return (dispatch) => {
    try {
      dispatch({
        type: REMOVE_ALERT,
        payload: {
          id: id,
        },
      });
    } catch (error) {
      console.error(error);
    } 
  };
};

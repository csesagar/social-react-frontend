import * as alertActions from "./alert.actions";
export const alertFeatureKey = "alert";

let initialState = {
  alerts: [],
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case alertActions.SET_ALERT:
      return {
        alerts: [...state.alerts, action.payload],
      };
    case alertActions.REMOVE_ALERT:
      let updatedAlerts = state.alerts.filter(
        (alert) => alert.id !== action.payload.id,
      );
      return {
        alerts: [...updatedAlerts],
      };
    default:
      return state;
  }
};

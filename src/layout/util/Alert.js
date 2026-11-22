import React from 'react';
import * as alertReducer from '../../redux/alerts/alert.reducer';
import {useSelector} from "react-redux";



let Alert = () => { 

    // get alerts Info from REDUX Store
    let alertState = useSelector((state ) => {
        return state[alertReducer.alertFeatureKey];
    });

    let {alerts} = alertState;

    return (
        <React.Fragment>
            {
                alerts.length > 0 &&
                <div className={`alert alert-${alerts[0].color} alert-dismissible animated slideInRight app-alert-toast`}>
                    {
                        alerts.map(alert => {
                            return(
                                <span key={alert.id}>
                                    <strong className="font-weight-bold">{alert.message}</strong><br/>
                                </span>
                            )
                        })
                    }
                    
                </div>
            }
        </React.Fragment>
    )
};
export default Alert;
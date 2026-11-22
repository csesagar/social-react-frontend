import React from 'react';
import {NavLink} from 'react-router-dom';
import * as userActions from '../../redux/users/user.actions';
import * as userReducer from '../../redux/users/user.reducer';

import {useDispatch, useSelector} from "react-redux";
let Navbar = () => {
     let dispatch = useDispatch();

    let userState = useSelector((state ) => {
        return state[userReducer.userFeatureKey];
    });

    let {isAuthenticated , user} = userState;

    let clickLogOut = () => {
        dispatch(userActions.logOutUser());
    };
    return (
       <React.Fragment>
           <nav className="navbar navbar-dark bg-teal navbar-expand-sm">
               <div className="container">
                   <NavLink to={'/'} className='navbar-brand'>
                       <i className='fa fa-code'/> Social</NavLink>
                   <div className="collapse navbar-collapse">
                       <ul className="navbar-nav mr-auto">
                           <li className="nav-item">
                               <NavLink to={'/developers'} className="nav-link">
                                   <i className="fa fa-users"/> Friends</NavLink>
                           </li>
                           {
                               isAuthenticated &&
                               <React.Fragment>
                                   <li className="nav-item">
                                       <NavLink to={'/posts/list'} className="nav-link">
                                           <i className="fa fa-list"/> Posts</NavLink>
                                   </li>
                                   <li className="nav-item">
                                       <NavLink to={'/profiles/dashboard'} className="nav-link">
                                           <i className="fa fa-sitemap"/> Dashboard</NavLink>
                                   </li>
                               </React.Fragment>
                           }
                       </ul>
                       <ul className="navbar-nav ml-auto align-items-sm-center">
                           {
                               !isAuthenticated ?
                                   <React.Fragment>
                                       <li className="nav-item">
                                           <NavLink to={'/users/register'} className="nav-link">Register</NavLink>
                                       </li>
                                       <li className="nav-item">
                                           <NavLink to={'/users/login'} className="nav-link">Login</NavLink>
                                       </li>
                                   </React.Fragment> :
                                   <React.Fragment>
                                       {
                                           user && Object.keys(user).length > 0 &&
                                           <li className="nav-item">
                                               <span className="nav-link d-flex align-items-center">
                                                   <img src={user.avatar} alt="" width={25} height={25} className="rounded-circle mr-2"/>
                                                   {user.name}
                                               </span>
                                           </li>
                                       }
                                       <li className="nav-item">
                                               <NavLink to={'/'} className="nav-link" onClick={clickLogOut}>Logout</NavLink>
                                           </li>
                                   </React.Fragment>
                           }
                       </ul>
                   </div>
               </div>
           </nav>
        </React.Fragment>
    );   
}
export default Navbar;  
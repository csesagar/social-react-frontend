import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import * as userReducer from "../../../redux/users/user.reducer";
import * as userActions from "../../../redux/users/user.actions";

import loginBackgroundVideo from "../../../assets/img/4.mp4";

let UserLogin = () => {
  let dispatch = useDispatch();
  const navigate = useNavigate();
const isAuthenticated = useSelector(
  state => state[userReducer.userFeatureKey].isAuthenticated
);

useEffect(() => {
  if (isAuthenticated) {
    navigate("/profiles/dashboard", { replace: true });
  }
}, [isAuthenticated, navigate]);

  let [user, setUser] = useState({
    email: "",
    password: "",
  });

  let [userError, setUserError] = useState({
    emailError: "",
    passwordError: "",
  });

  let validateEmail = (event) => {
    setUser({ ...user, email: event.target.value });
    let regExp = /^\w+([\\.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/;
    !regExp.test(event.target.value)
      ? setUserError({ ...userError, emailError: "Enter a proper Email" })
      : setUserError({ ...userError, emailError: "" });
  };

  let validatePassword = (event) => {
    setUser({ ...user, password: event.target.value });
    let regExp = /^[A-Za-z0-9]\w{7,14}$/;
    !regExp.test(event.target.value)
      ? setUserError({ ...userError, passwordError: "Enter a proper Password" })
      : setUserError({ ...userError, passwordError: "" });
  };

  let submitLogin = (event) => {
    event.preventDefault();
    if (userError.emailError.length > 0 || userError.passwordError.length > 0) {
      alert("Please fill the form properly");
      return;
    }
    dispatch(userActions.loginUser(user));
  };

  return (
    <main className="auth-page auth-page-centered">
      <video
        className="auth-background-video"
        src={loginBackgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <section className="auth-content auth-content-centered">
        <div className="container">
          <div className="row animated slideInLeft">
            <div className="col">
              <p className="h3 text-teal font-weight-bold">
                <i className="fa fa-sign-in-alt" /> Login
              </p>
              <p className="auth-welcome">
                Welcome Back, College Friends! 🎓 <br />
               
              </p>
            </div>
          </div>
          <div className="row animated zoomIn">
            <div className="col-md-6">
              <form onSubmit={submitLogin}>
                <div className="mb-2">
                  <input
                    required
                    name={"email"}
                    value={user.email}
                    onChange={validateEmail}
                    type="email"
                    className={`form-control ${userError.emailError.length > 0 ? "is-invalid" : ""}`}
                    placeholder="Email"
                  />
                  {userError.emailError.length > 0 ? (
                    <small className="text-danger">
                      {userError.emailError}
                    </small>
                  ) : null}
                </div>
                <div className="mb-2">
                  <input
                    required
                    name={"password"}
                    value={user.password}
                    onChange={validatePassword}
                    type="password"
                    className={`form-control ${userError.passwordError.length > 0 ? "is-invalid" : ""}`}
                    placeholder="Password"
                  />
                  {userError.passwordError.length > 0 ? (
                    <small className="text-danger">
                      {userError.passwordError}
                    </small>
                  ) : null}
                </div>
                <div className="mb-2">
                  <input
                    type="submit"
                    className="btn btn-teal btn-sm"
                    value="Login"
                  />
                </div>
              </form>
              <small>
                Don't have an Account ?
                <Link to={"/users/register"} className="text-teal">
                  {" "}
                  Register
                </Link>
              </small>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
export default UserLogin;

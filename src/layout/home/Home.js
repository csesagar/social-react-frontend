import React from "react";
import { Link } from "react-router-dom";
import backgroundVideo from "../../assets/img/3.mp4";
import * as userReducer from "../../redux/users/user.reducer";

import { useSelector } from "react-redux";

let Home = () => {
  let userState = useSelector((state) => {
    return state[userReducer.userFeatureKey];
  });

  let { isAuthenticated, user } = userState;
  return (
    <React.Fragment>
      <div className="landing-page">
        <video
          className="landing-background-video"
          src={backgroundVideo}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        {isAuthenticated ? (
          <React.Fragment>
            <div className="wrapper">
              <div className="d-flex flex-column justify-content-center align-items-center text-center h-100">
                <h5 className="display-4">Social App</h5>
                <p>
                  Bring your Friends closer—share your thoughts, discover what’s
                  happening, and stay connected through conversations with the
                  people who matter most.
                </p>
              </div>
            </div>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <div className="wrapper">
              <div className="d-flex flex-column justify-content-center align-items-center text-center h-100">
                <h5 className="display-4">Social App</h5>
                <p>
                  Bring your Friends closer—share your thoughts, discover what’s
                  happening, and stay connected through conversations with the
                  people who matter most.
                </p>
                <div>
                  <Link
                    to={"users/register"}
                    className="btn btn-light text-teal btn-sm"
                  >
                    Register
                  </Link>
                  <Link
                    to={"users/login"}
                    className="btn btn-teal text-white btn-sm"
                  >
                    Login
                  </Link>
                </div>
              </div>
            </div>
          </React.Fragment>
        )}
      </div>
    </React.Fragment>
  );
};
export default Home;

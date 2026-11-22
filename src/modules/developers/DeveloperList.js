import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import * as developerActions from "../../redux/developers/develper.actions";
import * as developerReducer from "../../redux/developers/developer.reducer";
import { useDispatch, useSelector } from "react-redux";
import Spinner from "../../layout/util/Spinner";

let DeveloperList = () => {
  let dispatch = useDispatch();

  // fetch developer Info from REDUX Store
  let developerState = useSelector((state) => {
    return state[developerReducer.developerFeatureKey];
  });

  let { loading, developers, error } = developerState;

  useEffect(() => {
    dispatch(developerActions.getAllDevelopers());
  }, [dispatch]);

  return (
     <React.Fragment>
            <section className="developer-list-page">
                <div className="container">
                    <div className="row animated slideInLeft developer-list-intro">
                        <div className="col">
                            <p className="h3 text-teal font-weight-bold">
                                <i className="fa fa-users"/> Our College Friends – Stay Connected Forever </p>
                            <p>College life is one of the most memorable chapters of our lives. During these years, we made wonderful friends, shared countless memories, supported each other, and created bonds that will last forever.

As time passes, everyone moves forward in their personal and professional lives. Some of us are working in different cities, some are pursuing higher studies, and others are following their dreams.

The purpose of this page is to bring all our college friends together in one place, where everyone can share their details, including their name, hometown, current city, profession, contact information, and life updates.

No matter where life takes us, this page will help us stay connected, celebrate each other's achievements, and keep our college friendship alive forever.

Once college friends, always friends! </p>
                        </div>
                    </div>
                    {
                        loading ? <Spinner/> :
                            <React.Fragment>
                                    {
                                        developers.length > 0 &&
                                            developers.map(developer => {
                                                return(
                                                    <div className="row mt-3" key={developer._id}>
                                                        <div className="col" >
                                                            <div className="card">
                                                                <div className="card-body bg-light-grey">
                                                                    <div className="row align-items-center">
                                                                        <div className="col-md-4">
                                                                            <img src={developer.user.avatar} alt="" className='img-fluid img-thumbnail'/>
                                                                        </div>
                                                                        <div className="col-md-4">
                                                                            <p className="h3">{developer.user.name}</p>
                                                                            <small>{developer.designation}</small><br/>
                                                                            <small>{developer.company}</small><br/>
                                                                            <small>{developer.location}</small><br/>
                                                                            <Link to={`/developers/${developer._id}`} className="btn btn-teal btn-sm">Profile</Link>
                                                                        </div>
                                                                        <div className="col-md-4">
                                                                            {
                                                                                developer.skills.map(skill => {
                                                                                    return (
                                                                                        <span key={skill}>
                                                                                        <small className="badge badge-success p-2 m-1">
                                                                                           <i className="fa fa-check-circle"/> {skill}</small><br/>
                                                                                    </span>
                                                                                    )
                                                                                })
                                                                            }
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            })
                                    }

                            </React.Fragment>
                    }
                </div>
            </section>
        </React.Fragment>
  );
};
export default DeveloperList;

import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./layout/home/Home";
import Navbar from "./layout/navbar/Navbar";
import UserRegister from "./modules/users/components/UserRegister";
import UserLogin from "./modules/users/components/UserLogin";
import DeveloperList from "./modules/developers/DeveloperList";
import DeveloperDetails from "./modules/developers/DeveloperDetails";
import Alert from "./layout/util/Alert";
import Dashboard from "./modules/Profile/Dashboard";
import * as userActions from "./redux/users/user.actions";
import { useDispatch } from "react-redux";
import CreateProfile from "./modules/Profile/CreateProfile";
import EditProfile from "./modules/Profile/EditProfile";
import AddExperience from "./modules/Profile/AddExperience";
import AddEducation from "./modules/Profile/AddEducation";
import PostList from "./modules/posts/PostList";
import PostDetails from "./modules/posts/PostDetails";
import PrivateRoute from "./router/PrivateRoute";

let App = () => {
  let dispatch = useDispatch();
  useEffect(() => {
    dispatch(userActions.getUserInfo());
  }, [dispatch]);
  return (
    <React.Fragment>
      <Router>
        <Navbar />
        <Alert />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users/register" element={<UserRegister />} />
          <Route path="/users/login" element={<UserLogin />} />
<Route path="/developers" element={<DeveloperList />} />
<Route path="/developers/:developerId" element={<DeveloperDetails />} />

<Route element={<PrivateRoute />}>
  <Route path="/profiles/dashboard" element={<Dashboard />} />
  <Route path="/profiles/create" element={<CreateProfile />} />
  <Route path="/profiles/edit/:profileId" element={<EditProfile />} />
  <Route path="/profiles/education" element={<AddEducation />} />
  <Route path="/profiles/experience" element={<AddExperience />} />
  <Route path="/posts/list" element={<PostList />} />
  <Route path="/posts/:postId" element={<PostDetails />} />
</Route>
         
        </Routes>
      </Router>
    </React.Fragment>
  );
};

export default App;

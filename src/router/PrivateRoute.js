import { Navigate, Outlet } from "react-router-dom";
import * as UserUtil from "../authUtil/UserUtil";

const PrivateRoute = () =>
  UserUtil.isLoggedIn()
    ? <Outlet />
    : <Navigate to="/users/login" replace />;

export default PrivateRoute;
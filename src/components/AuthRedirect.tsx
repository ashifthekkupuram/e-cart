import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { type RootState } from "../redux/store";

const AuthRedirect = () => {
  const uid = useSelector((state: RootState) => state.user.uid);

  return uid ? <Navigate to="/home" /> : <Outlet />;
};

export default AuthRedirect;

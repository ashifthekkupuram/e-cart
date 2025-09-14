import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { type RootState } from "../redux/store";

const AuthRequired = () => {
  const uid = useSelector((state: RootState) => state.user.uid);

  return uid ? <Outlet /> : <Navigate to="/login" />;
};

export default AuthRequired;

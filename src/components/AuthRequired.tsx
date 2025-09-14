import { Outlet, Navigate } from "react-router-dom";

const AuthRequired = () => {
  const authenticated = false;

  return authenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default AuthRequired;

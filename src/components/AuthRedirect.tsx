import { Outlet, Navigate } from "react-router-dom";

const AuthRedirect = () => {
  const authenticated = false;

  return authenticated ? <Navigate to="/" /> : <Outlet />;
};

export default AuthRedirect;

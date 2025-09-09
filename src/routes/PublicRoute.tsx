import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

const PublicRoute = ({ children }:any) => {
  const user = useSelector((state: RootState) => state.auth.user);
  return !user ? children : <Navigate to="/" replace />;
};

export default PublicRoute;

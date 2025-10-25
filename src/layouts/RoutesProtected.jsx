import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthorizationContext } from "../contexts/LocaleContext";

export const RoutesProtected = ({ children, mode }) => {
  const { authenticatedUser } = React.useContext(AuthorizationContext);
  const currentLocation = useLocation();

  if (!authenticatedUser && mode === "auth") {
    return <Navigate to="/login" state={{ from: currentLocation }} replace />;
  }

  if (authenticatedUser && mode === "public") {
    return <Navigate to="/" state={{ from: currentLocation }} replace />;
  }

  return children;
};

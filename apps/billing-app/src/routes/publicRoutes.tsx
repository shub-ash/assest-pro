import { Navigate } from "react-router-dom";

export const publicRoutes = [
  {
    path: "/*",
    element: <Navigate to="/sigmn-in" />,
  },
  { path: "*", element: <Navigate to="/auth/login" /> },
];

import { useRoutes } from "react-router-dom";
import { protectedRoutes } from "./protectedRoutes";

export const AppRoutes = () => {
  const routes = protectedRoutes(); // ✅ must CALL it
  return useRoutes(routes);
};

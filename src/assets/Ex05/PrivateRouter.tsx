import { Navigate } from "react-router-dom";
import { useState } from "react";
import Account from "./Account";

function PrivateRouter() {
  const [isAuth] = useState<boolean>(true); 
  return isAuth ? <Account /> : <Navigate to="/login" />;
}

export default PrivateRouter;

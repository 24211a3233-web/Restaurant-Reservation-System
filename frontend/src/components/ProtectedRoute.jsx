import { Navigate } from "react-router-dom";


function ProtectedRoute({ children, adminOnly }) {


  const token = localStorage.getItem("token");


  const role = localStorage.getItem("role");


  // No login

  if (!token) {

    return <Navigate to="/" />;

  }


  // Admin protection

  if (adminOnly && role !== "admin") {

    return <Navigate to="/dashboard" />;

  }


  return children;


}


export default ProtectedRoute;
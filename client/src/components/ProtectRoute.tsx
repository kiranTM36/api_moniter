
import { Navigate, Outlet } from "react-router-dom";

interface userData {
  role: string;
  id: number;
  email: string;
  name: string;
}

interface user {
  user: userData | null;
}

const ProtectRoute: React.FC<user> = ({ user }) => {

  console.log(user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectRoute;

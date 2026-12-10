import { useAuth } from "../../contexts/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  return (
    <>
      <p>Selamat datang, {user.fullName}</p>
    </>
  );
};

export default Dashboard;

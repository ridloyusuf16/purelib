import { useAuth } from "../../contexts/AuthContext";

const DashboardPage = () => {
  const { user } = useAuth();
  return (
    <>
      <p>Selamat datang, {user.fullName}</p>
    </>
  );
};

export default DashboardPage;

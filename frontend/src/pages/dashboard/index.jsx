import { useLocalStorage } from "react-use";
// import { useAuth } from "../../contexts/AuthContext";

const DashboardPage = () => {
  const [user, ] = useLocalStorage("user", "");
  return (
    <>
      <p>Selamat datang, {user.fullName}</p>
    </>
  );
};

export default DashboardPage;

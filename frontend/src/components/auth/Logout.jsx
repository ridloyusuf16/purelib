import { useNavigate } from "react-router";
import { useLocalStorage, useEffectOnce } from "react-use";

export default function Logout() {
  const [, setUser] = useLocalStorage("user", "");
  const [, setToken] = useLocalStorage("token", "");
  const navigate = useNavigate()

  function handleLogout(){
    setUser("");
    setToken("");

    navigate("/auth/login");
  }
  useEffectOnce(() => {
    handleLogout()
  },[]);

  return <></>
}

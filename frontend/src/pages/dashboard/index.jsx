import { useAuth } from "../../contexts/AuthContext";

const Dashboard = () => {
    const { user, logout } = useAuth();
    
    return (
        <div>
            <p>Selamat datang, {user.fullName}</p>
            <button onClick={logout}>Logout</button>
        </div>
    )
}

export default Dashboard;
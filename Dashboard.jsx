import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="container">

      {/* Sidebar */}
      <div className="cls1">

        <ul className="menu menu ">
          <li>
            <Link to="/AddUser">Add User</Link>
          </li>
          <li>
            <Link to="/">Home</Link>
          </li>
        </ul>

      </div>
  

    </div>
  );
}

export default Dashboard;


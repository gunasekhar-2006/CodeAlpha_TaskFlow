import { Link }
from "react-router-dom";

import {
  useContext
} from "react";

import {
  AuthContext
} from "../context/AuthContext";

const Sidebar = () => {

  const {
    user,
    logout
  } = useContext(AuthContext);

  return (

    <div className="sidebar">

      <h1 className="logo">
        TaskFlow
      </h1>

      <div className="sidebar-links">

        <Link to="/">
          Dashboard
        </Link>

        {
          user ? (

            <button
              className="btn"
              onClick={logout}
            >
              Logout
            </button>

          ) : (
            <>
              <Link to="/login">
                Login
              </Link>

              <Link to="/register">
                Register
              </Link>
            </>
          )
        }

      </div>

    </div>
  );
};

export default Sidebar;
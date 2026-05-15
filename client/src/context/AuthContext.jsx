import {
  createContext,
  useState
} from "react";

export const AuthContext =
  createContext();

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {

    const storedUser =
      localStorage.getItem("taskflow_user");

    return storedUser
      ? JSON.parse(storedUser)
      : null;
  });

  const login = (userData) => {

    localStorage.setItem(
      "taskflow_user",
      JSON.stringify(userData)
    );

    setUser(userData);
  };

  const logout = () => {

    localStorage.removeItem(
      "taskflow_user"
    );

    setUser(null);
  };

  return (

    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>
  );
};

export default AuthProvider;
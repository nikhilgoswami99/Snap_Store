import React, {
  Children,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { getCurrentUser } from "../lib/appwrite";

let GlobalContext = createContext();

export const useGlobalContext = () => {
  return useContext(GlobalContext);
};

const GlobalProvider = ({ children }) => {
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        const result = await getCurrentUser();
        
        if (result) {
          setIsLogged(true);
          setUser(result);
        } else {
          setIsLogged(false);
          setUser(null);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, []);

  return (
    <GlobalContext.Provider
      value={{ isLogged, user, loading, setIsLogged, setLoading, setUser}}
    >
      {children}
    </GlobalContext.Provider>
  );
};


export default GlobalProvider;

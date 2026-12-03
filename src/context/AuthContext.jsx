
import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;
const AuthContext = React.createContext();

function AuthProviderWrapper(props) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [authError, setAuthError] = useState(null);

    const storeToken = (token) => {
        localStorage.setItem("authToken", token);
    };

    const removeToken = () => {
        localStorage.removeItem("authToken");
    };

    const authenticateUser = () => {
        const storedToken = localStorage.getItem("authToken");

        if (!storedToken) {
            setIsLoggedIn(false);
            setUser(null);
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setAuthError(null);

        axios.get(`${API_URL}/auth/verify`, {
            headers: {
                Authorization: `Bearer ${storedToken}`
            }
        })
        .then((response) => {
            setIsLoggedIn(true);
            setUser(response.data);
            setIsLoading(false);
        })
        .catch((error) => {
            removeToken();
            setIsLoggedIn(false);
            setUser(null);
            setAuthError(
                error.response?.data?.message || "Authentication failed"
            );
            setIsLoading(false);
        });
    };

    const logOutUser = () => {
        removeToken();
        setIsLoggedIn(false);
        setUser(null);
        setAuthError(null);
        setIsLoading(false);
    };

    useEffect(() => {
        authenticateUser();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                isLoggedIn,
                isLoading,
                user,
                storeToken,
                authenticateUser,
                logOutUser,
                authError
            }}
        >
            {props.children}
        </AuthContext.Provider>
    );
}

export { AuthProviderWrapper, AuthContext };


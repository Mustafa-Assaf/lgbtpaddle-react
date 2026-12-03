import {Navigate} from "react-router-dom";
import {AuthContext} from "../context/AuthContext";
import {useContext} from "react";

function AdminRoute({children}){
    const {isLoggedIn, isLoading, user} = useContext(AuthContext)
    
    if (isLoading) return <p>Loading....</p>;

    if(!isLoggedIn) {
        return <Navigate to= "/login"/>;
    }

    if (user.role !=="admin"){
        return <Navigate to="profile"/>
    }

    return children
}

export default AdminRoute
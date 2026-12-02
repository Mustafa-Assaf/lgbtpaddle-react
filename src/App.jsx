
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Sessions from "./pages/Sessions";
import SessionDetails from "./pages/SessionDetails";
import Championship from "./pages/Championship";
import Admin from "./pages/Admin";

function App() {
    const location = useLocation();

    return (
        <>
            {location.pathname !== "/" && <Navbar />}

            <Routes>
                {/* Public routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Protected routes */}
                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/sessions"
                    element={
                        <ProtectedRoute>
                            <Sessions />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/sessions/:sessionId"
                    element={
                        <ProtectedRoute>
                            <SessionDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/championship"
                    element={
                        <ProtectedRoute>
                            <Championship />
                        </ProtectedRoute>
                    }
                />

                {/* Admin route */}
                <Route
                    path="/admin"
                    element={
                        <AdminRoute>
                            <Admin />
                        </AdminRoute>
                    }
                />
            </Routes>
        </>
    );
}

export default App;

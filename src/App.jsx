import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";

import MainLayout from "./layout/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Post from "./pages/Post";
import Profile from "./pages/Profile";
import EditPost from "./pages/EditPost";
import Notifications from "./pages/Notifications";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/create"
            element={
              <ProtectedRoute>
                <CreatePost />
              </ProtectedRoute>
            }
          />

          <Route path="/posts/:id" element={<Post />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/edit/:id" element={<EditPost />} />

          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
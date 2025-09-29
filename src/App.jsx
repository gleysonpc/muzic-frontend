import { Fragment } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import ThemeProvider from "./context/ThemeContext";
import AuthProvider from "./context/AuthContext";

import "./css/style.css";

import { PageContainer } from "./pages/PageContainer";
import { Home } from "./pages/Home";
import { Users } from "./pages/Users";
import { Cats } from "./pages/Cats";
import { Signup } from "./pages/Signup";
import { Signin } from "./pages/Signin";
import { PrivateRoute } from "./utils/PrivateRoute";
import { Toaster } from "react-hot-toast";

const PrivateRoutes = () => (
  <PrivateRoute>
    <PageContainer />
  </PrivateRoute>
);

const AppRoutes = () => (
  <Routes>
    <Route path="/signup" element={<Signup />} />
    <Route path="/signin" element={<Signin />} />

    <Route element={<PrivateRoutes />}>
      <Route exact path="/" element={<Home />} />
      <Route exact path="/users" element={<Users />} />
      <Route exact path="/cats" element={<Cats />} />
    </Route>
  </Routes>
);

function App() {
  return (
    <Router>
      <Toaster />
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;

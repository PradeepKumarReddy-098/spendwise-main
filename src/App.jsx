import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login/Login.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Expenses from "./pages/Expenses/Expenses.jsx";
import Categories from "./pages/Categories/Categories.jsx";
import Profile from "./pages/Profile/Profile.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import { ExpenseProvider } from "./context/ExpenseContext.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import ProtectedRoute from "./component/ProtectedRoute.jsx";
import Demo from "./Demo.jsx";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/abc" element={<Demo />} />
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route
          element={
            <ExpenseProvider>
              <MainLayout />
            </ExpenseProvider>
          }
        >
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/expenses" element={<Expenses />} />

          <Route path="/categories" element={<Categories />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;

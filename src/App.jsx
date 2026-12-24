import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login/Login.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Expenses from "./pages/Expenses/Expenses.jsx";
import Categories from "./pages/Categories/Categories.jsx";
import Profile from "./pages/Profile/Profile.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import { ExpenseProvider } from "./context/ExpenseContext.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import "./App.css";

function App() {
  const userName = "john";
  const monthlyBudget = 30000;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <ExpenseProvider>
            <MainLayout />
          </ExpenseProvider>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/dashboard"
          element={
            <Dashboard userName={userName} monthlyBudget={monthlyBudget} />
          }
        />
        <Route path="/expenses" element={<Expenses />} />

        <Route path="/categories" element={<Categories />} />
        <Route
          path="/profile"
          element={
            <Profile userName={userName} monthlyBudget={monthlyBudget} />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/exit" element={<h1>I"M outside of main layout</h1>} />
    </Routes>
  );
}

export default App;

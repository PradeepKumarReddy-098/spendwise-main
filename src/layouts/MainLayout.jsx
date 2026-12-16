import Sidebar from "../component/Sidebar/Sidebar.jsx";
import Navbar from "../component/Navbar/Navbar.jsx";
import "./MainLayout.css";

function MainLayout({ children }) {
  return (
    <div className="main-layout">
      <Sidebar />
      <div className="main-layout-body">
        <Navbar />
        <main>{children}</main>
      </div>
    </div>
  );
}

export default MainLayout;

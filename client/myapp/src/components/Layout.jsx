import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

const Layout = () => {
  return (
    <div className="container">
      <NavBar />
      <Outlet /> {/* This renders the child routes */}
    </div>
  );
};

export default Layout;
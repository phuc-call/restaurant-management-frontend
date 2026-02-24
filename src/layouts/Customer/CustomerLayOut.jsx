import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import "../../assets/css/HomeNew.css";


const CustomerLayout = () => {
  return (
    <>
      <Header />
      <main style={{ marginTop: "80px" }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default CustomerLayout;

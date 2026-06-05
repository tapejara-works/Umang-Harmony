import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { api } from "../api";

export default function Layout() {
  const [siteInfo, setSiteInfo] = useState(null);
  const location = useLocation();

  useEffect(() => {
    api.getSite().then(setSiteInfo).catch(() => {});
  }, []);

  useEffect(() => {
    const path = location.pathname;
    let title = "Umang Harmony Welfare Society";
    
    if (path === "/") {
      title = "Umang Harmony | Livelihood & Women Empowerment";
    } else if (path === "/about") {
      title = "About Us | Umang Harmony";
    } else if (path === "/leadership") {
      title = "Leadership | Umang Harmony";
    } else if (path === "/impact-stories") {
      title = "Impact Stories | Umang Harmony";
    } else if (path === "/highlights") {
      title = "Highlights & Updates | Umang Harmony";
    } else if (path === "/get-involved") {
      title = "Get Involved | Umang Harmony";
    }
    
    document.title = title;
  }, [location]);

  return (
    <div className="app-layout">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer siteInfo={siteInfo} />
    </div>
  );
}

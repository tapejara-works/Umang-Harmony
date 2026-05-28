import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { api } from "../api";

export default function Layout() {
  const [siteInfo, setSiteInfo] = useState(null);

  useEffect(() => {
    api.getSite().then(setSiteInfo).catch(() => {});
  }, []);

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

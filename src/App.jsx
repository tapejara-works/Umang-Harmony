import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Leadership from "./pages/Leadership";
import ImpactStories from "./pages/ImpactStories";
import Highlights from "./pages/Highlights";
import GetInvolved from "./pages/GetInvolved";
import StoryDetail from "./pages/StoryDetail";
import NotFound from "./pages/NotFound";
import "./App.css";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="leadership" element={<Leadership />} />
          <Route path="impact-stories" element={<ImpactStories />} />
          <Route path="impact-stories/:slug" element={<StoryDetail type="story" />} />
          <Route path="highlights" element={<Highlights />} />
          <Route path="highlights/:slug" element={<StoryDetail type="highlight" />} />
          <Route path="get-involved" element={<GetInvolved />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

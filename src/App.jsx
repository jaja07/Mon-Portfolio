import { useLayoutEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Themes } from "./pages/Themes";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Toaster } from "@/components/ui/toaster";

function ProjectScroll() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (pathname === "/" && hash === "#projects") {
      document.getElementById("projects")?.scrollIntoView({ behavior: "instant" });
    } else if (pathname.startsWith("/projets/")) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <>
      <Toaster />
      <BrowserRouter>
        <ProjectScroll />
        <Routes>
          <Route index element={<Home />} />
          <Route path="/themes" element={<Themes />} />
          <Route path="/projets/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

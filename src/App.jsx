import { useLayoutEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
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

// Alias anglais : /projects/:slug redirige vers l'URL canonique /projets/:slug.
function ProjectAliasRedirect() {
  const { slug } = useParams();
  const { hash } = useLocation();
  return <Navigate to={`/projets/${slug}${hash}`} replace />;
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
          <Route path="/projects/:slug" element={<ProjectAliasRedirect />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

/**
 * App.jsx — Root component with React Router.
 *
 * Routes:
 *   /                     → Home
 *   /projects             → Projects listing
 *   /projects/:id         → Project detail
 *   /process              → Our Process
 *   /contact              → Contact Us
 *   /admin/login          → Admin login
 *   /admin/projects       → Admin project list     (protected)
 *   /admin/projects/new   → Add new project        (protected)
 *   /admin/projects/edit/:id → Edit project         (protected)
 *   /admin/enquiries      → Admin enquiry list     (protected)
 */
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Public pages
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Process from "./pages/Process";
import Contact from "./pages/Contact";

// Admin pages
import Login from "./pages/admin/Login";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminProjects from "./pages/admin/AdminProjects";
import AdminProjectForm from "./pages/admin/AdminProjectForm";
import AdminEnquiries from "./pages/admin/AdminEnquiries";

/**
 * Layout wrapper for public pages — adds Navbar + Footer.
 */
function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh" }}>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* ── Public Routes ──────────────────── */}
        <Route
          path="/"
          element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          }
        />
        <Route
          path="/projects"
          element={
            <PublicLayout>
              <Projects />
            </PublicLayout>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <PublicLayout>
              <ProjectDetail />
            </PublicLayout>
          }
        />
        <Route
          path="/process"
          element={
            <PublicLayout>
              <Process />
            </PublicLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <PublicLayout>
              <Contact />
            </PublicLayout>
          }
        />

        {/* ── Admin Routes ───────────────────── */}
        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="projects" element={<AdminProjects />} />
          <Route path="projects/new" element={<AdminProjectForm />} />
          <Route path="projects/edit/:id" element={<AdminProjectForm />} />
          <Route path="enquiries" element={<AdminEnquiries />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

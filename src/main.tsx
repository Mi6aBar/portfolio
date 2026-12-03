import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { HomePage, SiteLayout } from "./App.tsx";
import { ProjectDetailPage } from "./components/ProjectDetailPage.tsx";
import { LanguageProvider } from "./i18n/LanguageContext.tsx";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "p/:projectId", element: <ProjectDetailPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  </StrictMode>,
);

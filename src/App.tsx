import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import AppErrorBoundary from "./components/errors/AppErrorBoundary";
import ToastViewport from "./components/errors/ToastViewport";

const ImagesPage = lazy(() => import("./pages/ImagesPage"));
const VideosPage = lazy(() => import("./pages/VideosPage"));
const StoryboardPage = lazy(() => import("./pages/StoryboardPage"));
const LibraryPage = lazy(() => import("./pages/LibraryPage"));
const CharacterFormPage = lazy(() => import("./pages/CharacterFormPage"));
const LocationFormPage = lazy(() => import("./pages/LocationFormPage"));
const ProjectFormPage = lazy(() => import("./pages/ProjectFormPage"));
const DesignShowcase = lazy(() => import("./pages/DesignShowcase"));

const loadingFallback = (
  <div className="min-h-[40vh] grid place-items-center text-foreground-secondary" role="status">
    Chargement…
  </div>
);

function App() {
  return (
    <AppErrorBoundary onReload={() => window.location.reload()}>
      <BrowserRouter>
        <Suspense fallback={loadingFallback}>
          <Routes>
        {/* Design showcase - accessible via /design */}
        <Route path="/design" element={<DesignShowcase />} />

        {/* Main app routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/images" replace />} />
          <Route path="images" element={<ImagesPage />} />
          <Route path="videos" element={<VideosPage />} />
          <Route path="library" element={<LibraryPage />} />

          {/* Storyboard routes */}
          <Route path="storyboard" element={<StoryboardPage />} />

          {/* Form routes */}
          <Route
            path="storyboard/character/new"
            element={<CharacterFormPage />}
          />
          <Route
            path="storyboard/character/:id"
            element={<CharacterFormPage />}
          />
          <Route
            path="storyboard/location/new"
            element={<LocationFormPage />}
          />
          <Route
            path="storyboard/location/:id"
            element={<LocationFormPage />}
          />
          <Route path="storyboard/project/new" element={<ProjectFormPage />} />
          <Route
            path="storyboard/project/:id/edit"
            element={<ProjectFormPage />}
          />
        </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
      <ToastViewport />
    </AppErrorBoundary>
  );
}

export default App;

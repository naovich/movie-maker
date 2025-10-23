import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import ImagesPage from "./pages/ImagesPage";
import VideosPage from "./pages/VideosPage";
import StoryboardPage from "./pages/StoryboardPage";
import LibraryPage from "./pages/LibraryPage";
import CharacterFormPage from "./pages/CharacterFormPage";
import LocationFormPage from "./pages/LocationFormPage";
import ProjectFormPage from "./pages/ProjectFormPage";
import DesignShowcase from "./pages/DesignShowcase";

function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import MainLayout from "./components/layout/MainLayout"
import ImagesPage from "./pages/ImagesPage"
import VideosPage from "./pages/VideosPage"
import StoryboardPage from "./pages/StoryboardPage"
import DesignShowcase from "./pages/DesignShowcase"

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
          <Route path="storyboard" element={<StoryboardPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Image, Video, Layout, Library } from "lucide-react";
import { useNavigationStore } from "../../stores/navigationStore";

export default function MainLayout() {
  const location = useLocation();
  const lastStoryboardPath = useNavigationStore((state) => state.lastStoryboardPath);
  const setLastStoryboardPath = useNavigationStore((state) => state.setLastStoryboardPath);

  // Sauvegarder le chemin Storyboard actuel quand on navigue dedans
  useEffect(() => {
    if (location.pathname.startsWith("/storyboard")) {
      setLastStoryboardPath(location.pathname);
    }
  }, [location.pathname, setLastStoryboardPath]);

  const tabs = [
    { path: "/images", label: "Images", icon: Image },
    { path: "/videos", label: "Vidéos", icon: Video },
    {
      path: lastStoryboardPath,
      label: "Storyboard",
      icon: Layout,
      isStoryboard: true,
    },
    { path: "/library", label: "Bibliothèque", icon: Library },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-border px-6 py-2">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold text-foreground">Movie Maker</h1>
        </div>
      </header>

      {/* Navigation tabs */}
      <nav className="bg-white border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = location.pathname.startsWith(tab.path);

              return (
                <Link
                  key={tab.path}
                  to={tab.path}
                  className={`
                    inline-flex items-center gap-2 px-4 py-3 text-sm font-medium
                    border-b-2 transition-colors duration-200
                    ${
                      isActive
                        ? "border-primary text-primary"
                        : "border-transparent text-foreground-secondary hover:text-foreground hover:border-border-hover"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 px-6 py-4">
        <Outlet />
      </main>
    </div>
  );
}

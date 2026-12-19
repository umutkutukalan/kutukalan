import { Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./pages/Home";
import Musics from "./pages/Musics";
import Admin from "./pages/Admin";
import CreateMusic from "./pages/CreateMusic";
import CreateUser from "./pages/CreateUser";
import CreateContent from "./pages/CreateContent";
import Projects from "./pages/Projects";
import { useUser } from "./hooks/useUserContext";
import ProjectDetail from "./pages/ProjectDetail";
import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";
import GlobalMusicBar from "./components/musics/GlobalMusicBar";
import { useAudioPlayer } from "./context/AudioPlayerContext";
import { useAbout } from "./hooks/useAbout";
import Settings from "./pages/Settings";
import Competencies from "./pages/Competencies";
import CreateMobilApp from "./pages/CreateMobilApp";
import LoadingScreen from "./components/LoadingScreen";
import { UpdateMusic } from "./pages/UpdateMusic";
import NavbarTwo from "./components/NavbarTwo";
import { useLocation } from "react-router-dom";
import type { CSSProperties } from "react";

export const App = () => {
  const location = useLocation();
  const { user } = useUser();
  const { currentTrack, isPlaying, pause, playTrack } = useAudioPlayer();

  const { aboutLoading } = useAbout();

  // If current path starts with the secret prefix, render only CreateUser (full page)
  const secretCreateUserPrefix = "/kutukalan-login";
  if (location.pathname.startsWith(secretCreateUserPrefix)) {
    return <CreateUser />;
  }

  if (aboutLoading) {
    return <LoadingScreen key={location.pathname} />;
  }

  return (
    <>
      <div
        className="relative flex min-h-screen w-full flex-col pb-[var(--player-h)] focus:outline-none focus-visible:outline-none"
        style={
          { "--player-h": currentTrack ? "3rem" : "0rem" } as CSSProperties
        }
        tabIndex={0}
        onKeyDown={(e) => {
          if (
            (e.code === "Space" || e.key === " ") &&
            !location.pathname.startsWith("/create") &&
            !location.pathname.startsWith("/settings")
          ) {
            e.preventDefault();
            if (isPlaying) pause();
            else if (currentTrack) playTrack(currentTrack);
          }
        }}
      >
        <NavbarTwo />

        {/* h-full yerine flex-1: kalan alanı doldurur */}
        <div className="relative w-full flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:projectSlug" element={<ProjectDetail />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:blogSlug" element={<BlogDetail />} />
            <Route path="/musics" element={<Musics />} />
            <Route path="/competencies" element={<Competencies />} />
            {user?.role === "ADMIN" && (
              <>
                <Route path="/create-homecard" element={<Admin />} />
                <Route path="/create-mobile-app" element={<CreateMobilApp />} />
                <Route path="/create-music" element={<CreateMusic />} />
                <Route path="/update-music/:id" element={<UpdateMusic />} />
                <Route path="/create-content" element={<CreateContent />} />
                <Route path="/settings" element={<Settings />} />
              </>
            )}
          </Routes>
        </div>
      </div>
      {currentTrack && <GlobalMusicBar />}
    </>
  );
};

export default App;

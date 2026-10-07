import { useState } from "react";
import LoadingScreen from "./Componets/LoadingScreen";
import FuturisticCityCanvas from "./Componets/3d/FuturisticCityCanvas";
import Navbar from "./Componets/Navbar";
import Home from "./Sections/Home";
import About from "./Sections/About";
import Skills from "./Sections/Skills";
import Project from "./Sections/Project";
import Experience from "./Sections/Experience";
import Education from "./Sections/Education";
import GithubStats from "./Sections/Testmonals";
import Contact from "./Sections/Contact";
import Footer from "./Sections/Footer";
import CustomCursor from "./Componets/CustomCursor";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative text-white min-h-screen selection:bg-pink-500 selection:text-white bg-[#050508] overflow-x-hidden">
      {/* Futuristic Loading Initialization Screen */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {/* 3D WebGL Procedural Futuristic Smart City & AI Core Canvas */}
      <FuturisticCityCanvas />

      {/* Floating 3D Translucent Glass Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main className="relative z-10">
        <Home />
        <About />
        <Skills />
        <Project />
        <Experience />
        <Education />
        <GithubStats />
        <Contact />
      </main>

      <Footer />
      <CustomCursor />
    </div>
  );
}

export default App;
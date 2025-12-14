import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import StoryIntro from "./components/StoryIntro";

export default function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="min-h-screen font-gamer text-white bg-cyber">
      {!started && <StoryIntro onFinish={() => setStarted(true)} />}
      {started && (
        <>
          <Navbar />
          <Home />
          <Footer />
        </>
      )}
    </div>
  );
}

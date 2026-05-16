import Hero from "./sections/Hero";
import Navbar from "./components/Navbar";
import Quests from "./sections/Quest";
import Skills from "./sections/SkillTree";
import Log from "./sections/Log";
import Console from "./sections/Console";

function App() {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      <Hero />
      <Quests />
      <Skills />
      <Log />
      <Console />
    </div>
  );
}

export default App;

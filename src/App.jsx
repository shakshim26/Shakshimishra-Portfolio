import { useEffect } from "react";
import Home from "./pages/Home";
import "./App.css";
import "aos/dist/aos.css";
import AOS from "aos";

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return <Home />;
};

export default App;

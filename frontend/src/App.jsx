
import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import GetStarted from "./pages/GetStarted";
import Dashboard from "./pages/Dashboard";
import Demo from "./pages/Demo";

import { useTheme } from "./hooks/useTheme";

function App() {
  const { theme, toggle } = useTheme();

  // Handle selected sample dataset from Demo page
  const handleSuccess = (sampleData) => {
    console.log("Selected Dataset:", sampleData);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <LandingPage
            theme={theme}
            onThemeToggle={toggle}
          />
        }
      />

      <Route
        path="/getstarted"
        element={<GetStarted />}
      />

      <Route
        path="/dashboard"
        element={
          <Dashboard
            theme={theme}
            onThemeToggle={toggle}
          />
        }
      />

      <Route
        path="/demo"
        element={<Demo handleSuccess={handleSuccess} />}
      />
    </Routes>
  );
}

export default App;
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { LandingPage } from "./components/LandingPage";
import { Methodology } from "./components/Methodology";
import { StrokeForm } from "./components/StrokeForm";
import type { FormData } from "./types";

// ===== Wrapper LandingPage =====
function LandingPageWrapper() {
  const navigate = useNavigate();

  return (
    <LandingPage
      onStartCheck={() => navigate("/strokeForm")}
      onMethodology={() => navigate("/methodology")}
    />
  );
}

// ===== Wrapper Methodology =====
function MethodologyWrapper() {
  const navigate = useNavigate();

  // ✅ MethodologyProps membutuhkan onNavigate
  const handleNavigate = (target: "landing" | "methodology") => {
    if (target === "landing") navigate("/");
    else if (target === "methodology") navigate("/methodology");
  };

  return <Methodology onNavigate={handleNavigate} />;
}

// ===== Wrapper StrokeForm =====
function StrokeFormWrapper({ onPredict }: { onPredict: (data: FormData) => void }) {
  const navigate = useNavigate();

  const handleReset = () => navigate("/"); // reset → landing
  const handleNavigate = (target: "landing" | "strokeForm" | "methodology") => {
    switch(target) {
      case "landing":
        navigate("/"); 
        break;
      case "strokeForm":
        navigate("/strokeForm");
        break;
      case "methodology":
        navigate("/methodology");
        break;
    }
  };

  return (
    <StrokeForm
      onPredict={onPredict}
      onReset={handleReset}
      onNavigate={handleNavigate}
    />
  );
}


// ===== App =====
function App() {
  const handlePredict = (data: FormData) => {
    console.log("Data prediksi:", data);
    alert("Prediksi selesai!");
  };

  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <Routes>
          <Route path="/" element={<LandingPageWrapper />} />
          <Route path="/methodology" element={<MethodologyWrapper />} />
          <Route path="/strokeForm" element={<StrokeFormWrapper onPredict={handlePredict} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

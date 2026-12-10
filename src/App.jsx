import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import DeepSentryScan from "./pages/DeepSentryScan";
import ApiSecurity from "./pages/api_security";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import SQLMAP from "./pages/SQLMap";
import Features from "./pages/Features";
import ScanHistory from './pages/ScanHistory'
import AIImageDetector from "./pages/AIImageDetector";
import DosAssessment from "./pages/DosAssessment";
import AboutUs from "./pages/AboutUs";
import ScanReportDetails from "./pages/ScanReportDetails.jsx";
import UsersList from "./pages/UsersList.jsx";
import ChatbotSecurity from "./pages/ChatbotSecurity.jsx";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about_us" element={<AboutUs />} />

         {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route path="/deep_sentry_scan" element={<DeepSentryScan />} />
          <Route path="/api_security" element={<ApiSecurity />} />
          <Route path="/sql_map_tool" element={<SQLMAP />}/>
          <Route path="/dos-assessment"element={<DosAssessment />} />
          <Route path="/history" element={<ScanHistory />}/>
          <Route path="/scan-history/:reportId" element={<ScanReportDetails />} />
          <Route
              path="/users"
              element={<UsersList />}
            />
          <Route
              path="/chatbot_security"
              element={
                  <ChatbotSecurity />
              }
            />

          <Route path="/ai_img_detector" element={<AIImageDetector />}/>
        </Route>

        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
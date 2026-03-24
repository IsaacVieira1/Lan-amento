import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import MembersArea from "./components/MembersArea";
import { ScrollToTop } from "./components/ScrollToTop";
import Entregaveis from "./components/Entregaveis";
import { CommunityPage } from "./components/CommunityPage";
import VipSignup from "./components/VipSignup";
import VipSignin from "./components/VipSignin";
import VIP from "./components/VIP";

interface User {
  displayName: string;
  email: string;
  whatsapp?: string;
}

function App() {
  const [, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      const guestUser: User = {
        displayName: "Visitante",
        email: "visitante@example.com",
      };
      localStorage.setItem("user", JSON.stringify(guestUser));
      setUser(guestUser);
    }

    setLoadingUser(false);
  }, []);

  if (loadingUser) return null;

  return (
    <Router>
      <ScrollToTop />

      <Routes>
        {/* publicas */}
        <Route path="/members" element={<MembersArea />} />
        <Route path="/entregaveis" element={<Entregaveis />} />
        <Route path="/comunidade" element={<CommunityPage />} />

        {/* auth */}
        <Route path="/vip-signup" element={<VipSignup />} />
        <Route path="/signin" element={<VipSignin />} />

        {/* área protegida */}
        <Route path="/vip" element={<VIP />} />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/members" />} />
      </Routes>
    </Router>
  );
}

export default App;

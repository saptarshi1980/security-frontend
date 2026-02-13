import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ReportIncident from "./pages/ReportIncident";
import ViewIncidents from "./pages/ViewIncidents";
import React from "react";

export default function App() {
  const [token, setToken] = useState(null);
  const [page, setPage] = useState("dashboard"); // dashboard | report | view

  // Restore token on refresh
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const handleLogin = (jwtToken) => {
    setToken(jwtToken);
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if (!token) {
    return <Login onLogin={handleLogin} />;
  }

  if (page === "report") {
    return (
      <ReportIncident
        token={token}
        goBack={() => setPage("dashboard")}
      />
    );
  }

  if (page === "view") {
    return (
      <ViewIncidents
        token={token}
        goBack={() => setPage("dashboard")}
      />
    );
  }

  return (
    <Dashboard
      onReport={() => setPage("report")}
      onView={() => setPage("view")}
      onLogout={handleLogout}
    />
  );
}






// import { useState } from "react";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import ReportIncident from "./pages/ReportIncident";
// import ViewIncidents from "./pages/ViewIncidents";

// export default function App() {
//   const [token, setToken] = useState(null);
//   const [page, setPage] = useState("dashboard");

//   const handleLogin = (jwtToken) => {
//     setToken(jwtToken);
//     setPage("dashboard");
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     setToken(null);
//   };

//   if (!token) {
//     return <Login onLogin={handleLogin} />;
//   }

//   if (page === "report") {
//     return <ReportIncident goBack={() => setPage("dashboard")} />;
//   }

//   if (page === "view") {
//     return <ViewIncidents goBack={() => setPage("dashboard")} />;
//   }

//   return (
//     <Dashboard
//       onReport={() => setPage("report")}
//       onView={() => setPage("view")}
//       onLogout={handleLogout}
//     />
//   );
// }



// import { useState } from "react";
// import Login from "./pages/Login";
// import Incidents from "./pages/Incidents";

// export default function App() {
//   const [token, setToken] = useState(null);

//   // This function will be passed to Login
//   const handleLogin = (jwtToken) => {
//     setToken(jwtToken);
//   };

//   return (
//     <div>
//       {!token ? (
//         <Login onLogin={handleLogin} />
//       ) : (
//         <Incidents token={token} />
//       )}
//     </div>
//   );
// }

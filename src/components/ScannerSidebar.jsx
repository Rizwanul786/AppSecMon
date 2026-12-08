import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./ScannerSidebar.css";


const SCANNER_ITEMS = [
  {
    id: "web",
    icon: "◉",
    title: "Web Application",
    subtitle: "Deep Sentry",
    path: "/deep_sentry_scan",
  },
  {
    id: "auth",
    icon: "◎",
    title: "SQL-Map Tool",
    subtitle: "SQL Injection Tool",
    path: "/sql_map_tool",
  },
  {
    id: "api",
    icon: "⌘",
    title: "API Security",
    subtitle: "REST / GraphQL",
    path: "/api_security",
  },
  {
    id: "DoS Assessment",
    icon: "◈",
    title: "DoS Assessment",
    subtitle: "DoS Assessment",
    path: "/dos-assessment",
  },
  // {
  //   id: "img",
  //   icon: "⇄",
  //   title: "AI Image Generator",
  //   subtitle: "AI Image Generator",
  //   path: "/ai_img_detector",
  // },
  // {
  //   id: "attack-surface",
  //   icon: "⌁",
  //   title: "Attack Surface",
  //   subtitle: "Endpoints & paths",
  //   path: "/scanner/attack-surface",
  // },
  // {
  //   id: "technology",
  //   icon: "▣",
  //   title: "Technology",
  //   subtitle: "Stack detection",
  //   path: "/scanner/technology",
  // },
];


const PLATFORM_ITEMS = [
  {
    id: "history",
    icon: "◷",
    title: "Scan History",
    path: "/history",
  },
  {
    id: "Users List",
    icon: "▥",
    title: "Users List",
    path: "/users",
  },
  {
    id: "settings",
    icon: "⚙",
    title: "Settings",
    path: "/settings",
  },
];


export default function ScannerSidebar({
  open,
  onToggle,
}) {

  const navigate = useNavigate();
  const location = useLocation();
  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";


  function isActive(path) {
    return location.pathname === path;
  }


  function navigateTo(path) {
    navigate(path);
  }

  const handleLogout = async () => {
  try {
    const response = await fetch(`${API_BASE}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    });

    if (response.ok) {
      navigate("/");
    } else {
      console.error("Logout failed");
    }
  } catch (error) {
    console.error("Logout error:", error);
  }
};


  return (

    <aside
      className={
        `scanner-sidebar ${
          open
            ? "sidebar-open"
            : "sidebar-collapsed"
        }`
      }
    >

      {/* ==================================================
          BRAND
      ================================================== */}

      <div className="sidebar-brand">

        <div
          className="sidebar-logo"
          onClick={() => navigate("/")}
        >
          ◈
        </div>


        {open && (

          <div className="sidebar-brand-text">

            <div className="sidebar-brand-name">
              DeepSecure
            </div>

            <div className="sidebar-brand-version">
              SECURITY PLATFORM
            </div>

          </div>

        )}

      </div>


      {/* ==================================================
          ENVIRONMENT
      ================================================== */}

      {open && (

        <div className="scanner-environment">

          <span className="environment-dot"></span>

          <div>

            <div className="environment-title">
              SCANNER ONLINE
            </div>

            <div className="environment-subtitle">
              Authorized environment
            </div>

          </div>

        </div>

      )}


      {/* ==================================================
          SECURITY TESTING
      ================================================== */}

      <div className="sidebar-section">

        {open && (

          <div className="sidebar-section-title">
            SECURITY TESTING
          </div>

        )}


        <nav className="sidebar-nav">

          {SCANNER_ITEMS.map((item) => {

            const active = isActive(item.path);

            return (

              <button
                key={item.id}
                className={
                  `sidebar-item ${
                    active
                      ? "sidebar-item-active"
                      : ""
                  }`
                }
                onClick={() =>
                  navigateTo(item.path)
                }
                title={
                  open
                    ? ""
                    : item.title
                }
              >

                <span className="sidebar-item-icon">
                  {item.icon}
                </span>


                {open && (

                  <span className="sidebar-item-content">

                    <span className="sidebar-item-title">
                      {item.title}
                    </span>

                    {item.subtitle && (

                      <span className="sidebar-item-subtitle">
                        {item.subtitle}
                      </span>

                    )}

                  </span>

                )}


                {open && active && (

                  <span className="active-indicator">
                    ACTIVE
                  </span>

                )}

              </button>

            );

          })}

        </nav>

      </div>


      {/* ==================================================
          PLATFORM
      ================================================== */}

      <div className="sidebar-section sidebar-platform">

        {open && (

          <div className="sidebar-section-title">
            PLATFORM
          </div>

        )}


        <nav className="sidebar-nav">

          {PLATFORM_ITEMS.map((item) => {

            const active = isActive(item.path);

            return (

              <button
                key={item.id}
                className={
                  `sidebar-item ${
                    active
                      ? "sidebar-item-active"
                      : ""
                  }`
                }
                onClick={() =>
                  navigateTo(item.path)
                }
                title={
                  open
                    ? ""
                    : item.title
                }
              >

                <span className="sidebar-item-icon">
                  {item.icon}
                </span>


                {open && (

                  <span className="sidebar-item-content">

                    <span className="sidebar-item-title">
                      {item.title}
                    </span>

                  </span>

                )}

              </button>

            );

          })}

        </nav>

      </div>


      {/* ==================================================
          BOTTOM
      ================================================== */}

      <div className="sidebar-bottom">

        {open && (

          <div className="authorization-card">

            <div className="authorization-icon">
              !
            </div>

            <div>
              <strong> Authorized Testing</strong>

              <p>
                Only test systems you own
                or are authorized to assess.
              </p>

            </div>

          </div>

        )}


        <button className="sidebar-home-button" onClick={() => navigate("/")}>
          <span>←</span>

          {open && (
            <span>
              Back to Home
            </span>
          )}

        </button>

        <button className="sidebar-logout-button" onClick={handleLogout} >
          Logout
        </button>

      </div>


      <button
        className="sidebar-collapse"
        onClick={onToggle}
        aria-label="Toggle sidebar"
      >

        {open ? "‹" : "›"}

      </button>

    </aside>
  );
}
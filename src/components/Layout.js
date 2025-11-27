import React from "react";
import { useNavigate } from "react-router-dom";

function Layout({ children }) {
  const navigate = useNavigate();

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
        <div className="container">
          <span
            style={{ cursor: "pointer", fontWeight: "bold", fontSize: "20px" }}
            onClick={() => navigate("/list")}
          >
            학생 관리 프로그램
          </span>

          <div className="navbar-nav ms-auto">
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => navigate("/list")}
            >
              List
            </button>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/create")}
            >
              Create
            </button>
          </div>
        </div>
      </nav>

      <div className="container">{children}</div>
    </>
  );
}

export default Layout;

import React from "react";
import { Button } from "@mui/material";

interface SidebarProps {
  collapsed: boolean;
  toggleCollapse: () => void;
  toggleTheme: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  toggleCollapse,
  toggleTheme,
}) => {
  return (
    <div
      style={{
        width: collapsed ? "60px" : "200px",
        transition: "width 0.3s",
        background: "#2b2b2b",
        height: "100vh",
        padding: "10px",
      }}
    >
      <Button onClick={toggleCollapse} variant="contained" size="small">
        ≡
      </Button>
      <Button
        onClick={toggleTheme}
        variant="outlined"
        size="small"
        style={{ marginTop: "10px" }}
      >
        Switch Theme
      </Button>
    </div>
  );
};

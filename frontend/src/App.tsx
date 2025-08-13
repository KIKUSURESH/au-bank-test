import React, { useState } from "react";
import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "./styles/globalStyles";
import { lightTheme, darkTheme } from "./styles/theme";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./pages/Dashboard";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <GlobalStyle />
      <div style={{ display: "flex" }}>
        <Sidebar
          collapsed={collapsed}
          toggleCollapse={() => setCollapsed(!collapsed)}
          toggleTheme={() => setDarkMode(!darkMode)}
        />
        <div style={{ flex: 1, padding: "20px" }}>
          <Dashboard />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;

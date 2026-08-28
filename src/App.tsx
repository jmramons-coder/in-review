import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Sandbox } from "./components/Sandbox";
import { Play } from "./play/Play";
import { StoreProvider } from "./store";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <StoreProvider>
              <Play />
            </StoreProvider>
          }
        />
        <Route
          path="/play"
          element={
            <StoreProvider>
              <Play />
            </StoreProvider>
          }
        />
        <Route
          path="/app/*"
          element={
            <StoreProvider>
              <Sandbox />
            </StoreProvider>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

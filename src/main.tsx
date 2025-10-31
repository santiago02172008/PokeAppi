import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { App } from "./App"
import { Wrapper } from "./navigation"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/:id" element={<Wrapper/>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)



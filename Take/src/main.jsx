import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Rofees from "./Router/router.jsx";
import { Analytics } from "@vercel/analytics/react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Analytics/>
    <Rofees />
  </StrictMode>
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/klee-one/600.css";
import "@fontsource/noto-sans-jp/500.css";
import "./styles.css";
import App from "./App";
import { songs } from "./content";
import { validateSongs } from "./content/validate";

if (import.meta.env.DEV) {
  const errors = validateSongs(songs);
  if (errors.length) console.warn("[가사 데이터 점검]\n" + errors.join("\n"));
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

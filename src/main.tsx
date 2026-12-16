import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/global.css";
import "./styles/hero.css";
import "./styles/sections.css";
import "./styles/demo.css";
import "./styles/contact.css";

const root = document.getElementById("root");
if (root) {
  if (root.firstElementChild) hydrateRoot(root, <App />);
  else createRoot(root).render(<App />);
}

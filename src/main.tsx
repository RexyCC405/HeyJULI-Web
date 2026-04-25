import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import avatarIcon from "../assets/juli-avatar.png";

const favicon =
  document.querySelector<HTMLLinkElement>('link[rel="icon"]') ??
  (() => {
    const link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
    return link;
  })();

favicon.type = "image/png";
favicon.href = avatarIcon;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

import { ReleaseNotice } from './ReleaseNotice';
import { initializeTelemetry } from './telemetryRuntime';
import { TelemetryFirstRunNotice } from './TelemetryFirstRunNotice';
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <TelemetryFirstRunNotice />
    <ReleaseNotice />
  </StrictMode>,
);

void initializeTelemetry();

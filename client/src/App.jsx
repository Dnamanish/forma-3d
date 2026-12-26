
import { useEffect, useState } from "react";
import {
  Upload,
  Box,
  Palette,
  Settings2,
  ChevronLeft,
  ChevronRight,
  Save,
  RotateCcw,
} from "lucide-react";

import Scene from "./components/Scene";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [modelUrl, setModelUrl] = useState(
    "/models/DamagedHelmet.glb"
  );

  const [fileName, setFileName] = useState(
    "DamagedHelmet.glb"
  );

  const [backgroundColor, setBackgroundColor] =
    useState("#17181a");

  const [wireframe, setWireframe] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");

  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsStatus, setSettingsStatus] = useState("");
  const [loadingSettings, setLoadingSettings] = useState(true);

  // Sidebar states
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);

  // Camera reset state
  const [resetSignal, setResetSignal] = useState(0);

  // Load saved settings when the app starts
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await fetch(`${API_URL}/api/settings`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load settings");
        }

        if (data.settings) {
          setBackgroundColor(
            data.settings.backgroundColor || "#17181a"
          );

          setWireframe(data.settings.wireframe ?? false);
        }

        setSettingsStatus("Settings loaded");
      } catch (error) {
        console.error("Settings load error:", error);
        setSettingsStatus("Could not load saved settings");
      } finally {
        setLoadingSettings(false);
      }
    };

    loadSettings();
  }, []);

  // Clean up temporary browser URLs
  useEffect(() => {
    return () => {
      if (modelUrl.startsWith("blob:")) {
        URL.revokeObjectURL(modelUrl);
      }
    };
  }, [modelUrl]);

  // Upload model to backend
  const handleUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".glb")) {
      setUploadStatus("Please upload a valid GLB file.");
      event.target.value = "";
      return;
    }

    try {
      setUploading(true);
      setUploadStatus("");

      const formData = new FormData();
      formData.append("model", file);

      const response = await fetch(
        `${API_URL}/api/models/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setModelUrl(data.model.url);
      setFileName(data.model.originalName);
      setUploadStatus("Upload successful!");
    } catch (error) {
      console.error("Upload error:", error);
      setUploadStatus(error.message || "Upload failed");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  // Save viewer settings to MongoDB
  const handleSaveSettings = async () => {
    try {
      setSavingSettings(true);
      setSettingsStatus("");

      const response = await fetch(`${API_URL}/api/settings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          backgroundColor,
          wireframe,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save settings");
      }

      setSettingsStatus("Settings saved successfully!");
    } catch (error) {
      console.error("Settings save error:", error);
      setSettingsStatus(error.message || "Failed to save settings");
    } finally {
      setSavingSettings(false);
    }
  };

  // Reset camera view
  const handleResetView = () => {
    setResetSignal((prev) => prev + 1);
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="header">

        <div style={{ display: "flex", alignItems: "center" }}>
          <div className="logo">
            FORMA<span>3D</span>
          </div>

          <span className="header-label">
            PRODUCT VIEWER STUDIO
          </span>
        </div>

        <div className="header-right">

          <span className="status">
            ● Viewer Active
          </span>

          <button
            className="save-button"
            onClick={handleSaveSettings}
            disabled={savingSettings || loadingSettings}
          >
            <Save size={15} />
            {savingSettings ? "Saving..." : "Save Settings"}
          </button>

        </div>

      </header>

      <main
        className={`workspace
          ${leftCollapsed ? "left-collapsed" : ""}
          ${rightCollapsed ? "right-collapsed" : ""}
        `}
      >

        {/* Left Sidebar */}
        <aside
          className={`sidebar left-sidebar ${
            leftCollapsed ? "collapsed" : ""
          }`}
        >

          <div className="sidebar-heading">

            {!leftCollapsed && (
              <div className="section-title">
                <Box size={14} />
                Asset Manager
              </div>
            )}

            <button
              className="sidebar-toggle"
              onClick={() => setLeftCollapsed(!leftCollapsed)}
              title={leftCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-label={
                leftCollapsed
                  ? "Expand asset manager"
                  : "Collapse asset manager"
              }
            >
              {leftCollapsed ? (
                <ChevronRight size={18} />
              ) : (
                <ChevronLeft size={18} />
              )}
            </button>

          </div>

          {!leftCollapsed && (
            <>

              {/* Upload Model */}
              <div className="control-group">

                <label className="control-label">
                  Upload 3D Model
                </label>

                <label className="upload-box">
                  <Upload size={24} />

                  <p>Choose a 3D model</p>

                  <small>GLB files supported</small>

                  <input
                    type="file"
                    accept=".glb,model/gltf-binary"
                    onChange={handleUpload}
                    disabled={uploading}
                    hidden
                  />
                </label>

                <p className="file-name">
                  {fileName}
                </p>

                {uploading && (
                  <p className="subtext">
                    Uploading model...
                  </p>
                )}

                {uploadStatus && (
                  <p
                    className="subtext"
                    style={{
                      color:
                        uploadStatus === "Upload successful!"
                          ? "#7bc99a"
                          : "#e87945",
                    }}
                  >
                    {uploadStatus}
                  </p>
                )}

              </div>

              <hr className="divider" />

              {/* Current Asset */}
              <div className="control-group">

                <label className="control-label">
                  Current Asset
                </label>

                <div className="info-card">
                  <p>MODEL NAME</p>
                  <strong>{fileName}</strong>
                </div>

              </div>

              <hr className="divider" />

              {/* Reset View */}
              <div className="control-group">

                <label className="control-label">
                  View Controls
                </label>

                <button
                  className="reset-button"
                  onClick={handleResetView}
                >
                  <RotateCcw size={15} />
                  Reset Camera View
                </button>

                <p className="subtext">
                  Restore the original camera position and zoom.
                </p>

              </div>

            </>
          )}

        </aside>

        {/* 3D Viewport */}
        <section className="viewer">

          <div className="viewer-heading">
            <h2>3D Preview</h2>
            <p>Interact with your product model</p>
          </div>

          <Scene
            modelUrl={modelUrl}
            backgroundColor={backgroundColor}
            wireframe={wireframe}
            resetSignal={resetSignal}
          />

          <div className="viewer-hint">
            Left drag: Rotate · Right drag: Pan · Scroll: Zoom
          </div>

        </section>

        {/* Right Sidebar */}
        <aside
          className={`sidebar right-sidebar ${
            rightCollapsed ? "collapsed" : ""
          }`}
        >

          <div className="sidebar-heading">

            {!rightCollapsed && (
              <div className="section-title">
                <Settings2 size={14} />
                Viewer Settings
              </div>
            )}

            <button
              className="sidebar-toggle"
              onClick={() => setRightCollapsed(!rightCollapsed)}
              title={rightCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-label={
                rightCollapsed
                  ? "Expand viewer settings"
                  : "Collapse viewer settings"
              }
            >
              {rightCollapsed ? (
                <ChevronLeft size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </button>

          </div>

          {!rightCollapsed && (
            <>

              {/* Background Color */}
              <div className="control-group">

                <label className="control-label">
                  <Palette
                    size={14}
                    style={{
                      marginRight: 7,
                      verticalAlign: "middle",
                    }}
                  />
                  Background Color
                </label>

                <input
                  className="color-control"
                  type="color"
                  value={backgroundColor}
                  onChange={(e) =>
                    setBackgroundColor(e.target.value)
                  }
                />

                <p className="subtext">
                  Customize your viewport background.
                </p>

              </div>

              <hr className="divider" />

              {/* Wireframe */}
              <div className="control-group">

                <div className="toggle-row">
                  <span>Wireframe Mode</span>

                  <input
                    className="toggle"
                    type="checkbox"
                    checked={wireframe}
                    onChange={(e) =>
                      setWireframe(e.target.checked)
                    }
                  />
                </div>

                <p className="subtext">
                  Display the polygon structure of your model.
                </p>

              </div>

              <hr className="divider" />

              {/* Viewer Information */}
              <div className="control-group">

                <label className="control-label">
                  Viewer Information
                </label>

                <div className="info-card">
                  <p>RENDER ENGINE</p>
                  <strong>Three.js / WebGL</strong>
                </div>

                <div
                  className="info-card"
                  style={{ marginTop: 10 }}
                >
                  <p>MODEL FORMAT</p>
                  <strong>GLB / glTF</strong>
                </div>

                {settingsStatus && (
                  <p className="subtext" style={{ marginTop: 12 }}>
                    {settingsStatus}
                  </p>
                )}

              </div>

            </>
          )}

        </aside>

      </main>
    </div>
  );
}

export default App;

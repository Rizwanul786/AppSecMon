
import React, { useState, useRef, useEffect } from "react";
import "./AIImageDetector.css";
import ScannerSidebar from "../components/ScannerSidebar.jsx";

const API_BASE_URL = "http://127.0.0.1:8000";

const AIImageDetector = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const fileInputRef = useRef(null);

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/jpg",
  ];

  // =====================================================
  // CLEANUP IMAGE URLS
  // =====================================================

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
      if (result?.imageUrl) URL.revokeObjectURL(result.imageUrl);
    };
  }, [preview, result]);

  // =====================================================
  // HANDLE FILE
  // =====================================================

  const handleFile = (file) => {
    setError("");

    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, JPEG, PNG and WEBP images are allowed.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Maximum file size is 10 MB.");
      return;
    }

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (file) handleFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) handleFile(file);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // =====================================================
  // REMOVE FILE
  // =====================================================

  const removeFile = () => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // =====================================================
  // GENERATE IMAGE API
  // =====================================================

  const analyzeImage = async () => {
    if (!selectedFile) {
      setError("Please select an image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();

      formData.append("file", selectedFile);

      const response = await fetch(
        `${API_BASE_URL}/ai-image/generate`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        let message = "Image generation failed.";

        try {
          const errorData = await response.json();
          message = errorData.detail || message;
        } catch {
          message = `Server error: ${response.status}`;
        }

        throw new Error(message);
      }

      // POST returns JPEG bytes, not JSON
      const imageBlob = await response.blob();

      if (!imageBlob.type.startsWith("image/")) {
        throw new Error("Server did not return a valid image.");
      }

      // Read filename from FastAPI response header
      const filename = response.headers.get(
        "X-Generated-Filename"
      );

      if (!filename) {
        throw new Error(
          "Generated filename not received. Check FastAPI CORS expose_headers."
        );
      }

      const imageUrl = URL.createObjectURL(imageBlob);

      setResult({
        filename,
        imageUrl,
        downloadUrl: `${API_BASE_URL}/ai-image/download/${encodeURIComponent(filename)}`,
      });

    } catch (err) {
      console.error("Image generation error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="ai-image-detector">

      <ScannerSidebar
        open={sidebarOpen}
        onToggle={() =>
          setSidebarOpen(previous => !previous)
        }
      />

      <div className="page-header">
        <h1>AI Image Generation</h1>

        <p>
          Upload your image to generate a face-swapped image.
        </p>
      </div>

      {/* UPLOAD SECTION */}

      {!selectedFile && (
        <div
          className={`upload-box ${dragging ? "dragging" : ""}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={openFileDialog}
        >
          <div className="upload-icon">↑</div>

          <h3>Upload Image</h3>

          <p>Drag & drop your image here</p>

          <span>or click to browse</span>

          <div className="supported-files">
            JPG • JPEG • PNG • WEBP
            <br />
            Maximum size: 10 MB
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            hidden
          />
        </div>
      )}

      {/* SOURCE IMAGE PREVIEW */}

      {selectedFile && (
        <div className="analysis-container">

          <div className="preview-card">

            <div className="preview-header">
              <div>
                <h3>Uploaded Image</h3>
                <p>{selectedFile.name}</p>
              </div>

              <button
                type="button"
                className="remove-btn"
                onClick={removeFile}
                disabled={loading}
              >
                Remove
              </button>
            </div>

            <div className="image-preview">
              <img src={preview} alt="Uploaded source" />
            </div>

            <div className="file-info">

              <div>
                <span>File</span>
                <strong>{selectedFile.name}</strong>
              </div>

              <div>
                <span>Size</span>
                <strong>
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </strong>
              </div>

              <div>
                <span>Type</span>
                <strong>{selectedFile.type}</strong>
              </div>

            </div>

            <button
              type="button"
              className="analyze-btn"
              onClick={analyzeImage}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Generating Image...
                </>
              ) : (
                "Generate Image"
              )}
            </button>

          </div>

        </div>
      )}

      {/* ERROR MESSAGE */}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* GENERATED IMAGE RESULT */}

      {result && (
        <div className="analysis-container">

          <div className="preview-card">

            <div className="preview-header">
              <div>
                <h3>Generated Image</h3>
                <p>Your image has been generated successfully.</p>
              </div>
            </div>

            <div className="image-preview">
              <img
                src={result.imageUrl}
                alt="Generated result"
              />
            </div>

            <div className="file-info">
              <div>
                <span>Generated File</span>
                <strong>{result.filename}</strong>
              </div>

              <div>
                <span>Execution</span>
                <strong>CPU</strong>
              </div>
            </div>

            {/* DOWNLOAD */}

            <a
              href={result.downloadUrl}
              download={result.filename}
              className="analyze-btn"
            >
              Download Generated Image
            </a>

          </div>

        </div>
      )}

    </div>
  );
};

export default AIImageDetector;

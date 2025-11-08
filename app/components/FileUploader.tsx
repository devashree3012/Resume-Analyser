// app/components/FileUploader.tsx
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { formatSize } from "../lib/utils";

interface FileUploaderProps {
  onFileSelect?: (file: File | null) => void;
}

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0] || null;
      onFileSelect?.(file);
    },
    [onFileSelect]
  );

  const maxFileSize = 20 * 1024 * 1024; // 20MB

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    multiple: false,
    accept: { "application/pdf": [".pdf"] },
    maxSize: maxFileSize,
  });

  const file = acceptedFiles[0] || null;

  // inline styles so we don't touch app.css
  const containerStyle: React.CSSProperties = {
    width: "100%",
    borderRadius: 12,
    padding: 18,
    boxSizing: "border-box",
    background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.015))",
    border: "1px solid rgba(255,255,255,0.04)",
    boxShadow: isDragActive ? "0 8px 30px rgba(155,92,246,0.08)" : "0 4px 18px rgba(0,0,0,0.3)",
    transition: "box-shadow 160ms ease, transform 120ms ease",
    cursor: "pointer",
  };

  const centerStyle: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", gap: 6 };

  const hintStyle: React.CSSProperties = { color: "#A6ACD9", fontSize: 15, textAlign: "center", margin: 0 };

  const fileRowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    justifyContent: "space-between",
  };

  const fileInfoStyle: React.CSSProperties = { display: "flex", alignItems: "center", gap: 12, overflow: "hidden" };

  const fileTextStyle: React.CSSProperties = {
    color: "#E8EAF6",
    fontSize: 14,
    margin: 0,
    lineHeight: 1.1,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "calc(100% - 120px)",
  };

  const fileSubStyle: React.CSSProperties = { color: "#9FA6D6", fontSize: 13, margin: 0 };

  const removeBtnStyle: React.CSSProperties = {
    background: "transparent",
    border: "none",
    padding: 8,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const uploaderIconWrap: React.CSSProperties = {
    width: 64,
    height: 64,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: isDragActive ? "linear-gradient(90deg,#9B5CF6,#FF6AC1)" : "rgba(255,255,255,0.02)",
    boxShadow: isDragActive ? "0 8px 30px rgba(155,92,246,0.12)" : "none",
  };

  return (
    <div style={containerStyle} {...getRootProps()}>
      <input {...getInputProps()} />

      <div style={{ width: "100%" }}>
        {file ? (
          <div
            className="uploader-selected-file"
            onClick={(e) => e.stopPropagation()}
            style={{ display: "flex", alignItems: "center", gap: 12, width: "100%" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
              <img
                src="/images/pdf.png"
                alt="pdf"
                style={{ width: 40, height: 40, objectFit: "contain", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.6))" }}
              />
              <div style={fileInfoStyle}>
                <div style={{ minWidth: 0 }}>
                  <p style={fileTextStyle} title={file.name}>
                    {file.name}
                  </p>
                  <p style={fileSubStyle}>{formatSize(file.size)}</p>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                aria-label="Remove file"
                onClick={(e) => {
                  e.stopPropagation();
                  onFileSelect?.(null);
                }}
                style={removeBtnStyle}
              >
                <img src="/icons/cross.svg" alt="remove" style={{ width: 16, height: 16, opacity: 0.9 }} />
              </button>
            </div>
          </div>
        ) : (
          <div style={centerStyle}>
            <div style={uploaderIconWrap}>
              <img src="/images/pdf.png" alt="upload" style={{ width: 28, height: 28, opacity: isDragActive ? 1 : 0.9 }} />
            </div>

            <p style={hintStyle}>
              <span style={{ color: "#E8EAF6", fontWeight: 700 }}>Click to upload</span> or drag and drop
            </p>

            <p style={{ color: "#9FA6D6", fontSize: 13, margin: 0 }}>PDF (max {formatSize(maxFileSize)})</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUploader;

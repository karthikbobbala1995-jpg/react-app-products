import React, { useRef, useState } from "react";

const FileUpload = () => {
  const uploadRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleFileUpload = () => {
    uploadRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const containerStyle = {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8",
    fontFamily: "Arial, sans-serif"
  };

  const buttonStyle = {
    padding: "12px 25px",
    backgroundColor: "#4a90e2",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer"
  };

  const fileInfoStyle = {
    marginTop: "20px",
    padding: "10px 15px",
    backgroundColor: "#fff",
    borderRadius: "5px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    fontSize: "14px"
  };

  return (
    <div style={containerStyle}>
      <input
        type="file"
        ref={uploadRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      <button style={buttonStyle} onClick={handleFileUpload}>
        Upload File
      </button>

      {fileName && (
        <div style={fileInfoStyle}>
          Selected File: {fileName}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
import React, { useRef } from "react";

const ScrollToTopExample = () => {
  const topRef = useRef(null);

  const handleScrollTop = () => {
    topRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>

      <div ref={topRef} style={{ height: "600px", backgroundColor: "lightBlue" }}>
        Section 1
      </div>

      <div style={{ height: "600px", backgroundColor: "blue" }}>
        Section 2
      </div>

      <div style={{ height: "600px", backgroundColor: "green" }}>
        Section 3
      </div>

      <button
        onClick={handleScrollTop}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          padding: "10px"
        }}
      >
        Scroll To Top
      </button>
    </div>
  );
};

export default ScrollToTopExample;
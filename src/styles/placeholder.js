import React, { useState } from "react";

function Placeholder() {
  const [text, setText] = useState("Adventure Awaits");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="image-container">
      <img
        src="https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png"
        alt="Example"
        className="background-image"
      />
      <div className="overlay-text">
        <h1>{text}</h1>
      </div>
      <div className="input-container">
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Enter your text here"
        />
      </div>
    </div>
  );
}

export default Placeholder;

import React from "react";
import "./ClipItem.css";

function ClipItem({ title, description, start, source_clip, isHero }) {
  return (
    <div className={`clip-card ${isHero ? "hero" : ""}`}>
      <div className="clip-video">
        <iframe
          src={source_clip}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div className="clip-info">
        <h3>{title}</h3>
        <div className="stars">⭐ ⭐ ⭐ ⭐ ⭐</div>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default ClipItem;

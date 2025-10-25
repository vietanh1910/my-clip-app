import React, { useEffect, useState } from "react";
import ClipItem from "./ClipItem";
import "./ClipList.css";

function ClipList() {
  const [clips, setClips] = useState([]);

  useEffect(() => {
    fetch("/data/MyClip.json")
      .then((res) => res.json())
      .then((data) => setClips(data))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  if (clips.length === 0) return <p>Loading clips...</p>;

  const heroClip = clips[0];
  const otherClips = clips.slice(1);

  return (
    <main className="clip-list">
      {/* Hero clip on top */}
      <ClipItem {...heroClip} isHero={true} />

      {/* Other clips below */}
      <div className="clip-grid">
        {otherClips.map((clip, i) => (
          <ClipItem key={i} {...clip} />
        ))}
      </div>
    </main>
  );
}

export default ClipList;

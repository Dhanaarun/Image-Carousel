
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
      name: "GOECHALA TREK",
      location: "Sikkim, India",
      description: "Experience breathtaking views of the mighty Himalayan mountains.",
      difficulty: "Difficult"
    },
    {
      url: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200",
      name: "HAMPTA PASS",
      location: "Himachal Pradesh, India",
      description: "Explore beautiful green valleys and snow-covered mountain peaks.",
      difficulty: "Moderate"
    },
    {
      url: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200",
      name: "VALLEY OF FLOWERS",
      location: "Uttarakhand, India",
      description: "Discover colourful alpine flowers surrounded by beautiful mountains.",
      difficulty: "Moderate"
    },
    {
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
      name: "MARKHA VALLEY",
      location: "Ladakh, India",
      description: "Experience adventurous high-altitude trekking and stunning landscapes.",
      difficulty: "Difficult"
    },
    {
      url: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200",
      name: "FRIENDSHIP PEAK",
      location: "Himachal Pradesh, India",
      description: "Challenge yourself with an unforgettable Himalayan mountaineering adventure.",
      difficulty: "Advanced"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const current = images[currentIndex];

  return (
    <div className="container">

      <header className="navbar">
        <h2>⛰ EXPLORE INDIA</h2>
        <span>ADVENTURE • TREKKING • MOUNTAINEERING</span>
      </header>

      <main>
        <section className="hero">

          <div className="hero-image">
            <img
              key={currentIndex}
              src={current.url}
              alt={current.name}
            />
          </div>

          <div className="overlay"></div>

          <div className="content">

            <p className="tag">✦ DISCOVER THE INDIAN HIMALAYAS</p>

            <p className="location">{current.location}</p>

            <h1>{current.name}</h1>

            <p className="description">
              {current.description}
            </p>

            <div className="details">
              <div>
                <span>DIFFICULTY</span>
                <strong>{current.difficulty}</strong>
              </div>

              <div>
                <span>DESTINATION</span>
                <strong>{currentIndex + 1} / {images.length}</strong>
              </div>
            </div>

            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(current.name + " trekking India")}`}
              target="_blank"
              rel="noreferrer"
              className="explore-btn"
            >
              EXPLORE DESTINATION ↗
            </a>

          </div>

          <div className="controls">
            <button onClick={previousImage} aria-label="Previous image">
              ❮
            </button>

            <button onClick={nextImage} aria-label="Next image">
              ❯
            </button>
          </div>

          <div className="dots">
            {images.map((image, index) => (
              <span
                key={image.name}
                className={index === currentIndex ? "dot active" : "dot"}
                onClick={() => setCurrentIndex(index)}
              ></span>
            ))}
          </div>

        </section>

        <section className="about">
          <p>THE CALL OF THE MOUNTAINS</p>
          <h2>Adventure Begins Beyond The Ordinary</h2>
          <p>
            Discover India's most beautiful trekking trails,
            explore majestic mountains and experience
            unforgettable adventures.
          </p>
        </section>

      </main>

      <footer>
        © 2026 EXPLORE INDIA | MADE FOR ADVENTURE LOVERS
      </footer>

    </div>
  );
}

export default App;

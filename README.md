# Ex05 Image Carousel
## Date:

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM

## main.jsx 

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

## index.css

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
}

#root {
  width: 100%;
  min-height: 100vh;
}


## app.css

@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Oswald:wght@400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Montserrat', sans-serif;
  background: #07130f;
  color: white;
}

.container {
  min-height: 100vh;
}

.navbar {
  height: 80px;
  padding: 0 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #10231a;
  border-bottom: 1px solid #405346;
}

.navbar h2 {
  font-size: 21px;
  letter-spacing: 2px;
}

.navbar span {
  font-size: 10px;
  letter-spacing: 2px;
  color: #d9bf88;
}

.hero {
  height: 680px;
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #14271e;
}

.hero-image {
  position: absolute;
  inset: 0;
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: zoom 4s ease;
}

@keyframes zoom {
  from {
    transform: scale(1.08);
    opacity: 0.7;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(2, 15, 10, 0.9),
    rgba(2, 15, 10, 0.6),
    rgba(2, 15, 10, 0.1)
  );
}

.content {
  position: relative;
  z-index: 2;
  margin-left: 10%;
  max-width: 650px;
}

.tag {
  color: #e1c58b;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  margin-bottom: 30px;
}

.location {
  color: #e0d3b5;
  font-size: 15px;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.content h1 {
  font-family: 'Oswald', sans-serif;
  font-size: clamp(48px, 7vw, 90px);
  line-height: 1.1;
  margin-bottom: 22px;
}

.description {
  max-width: 480px;
  color: #e4e9e5;
  font-size: 14px;
  line-height: 1.9;
}

.details {
  display: flex;
  gap: 60px;
  margin: 35px 0;
}

.details div {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.details span {
  font-size: 10px;
  letter-spacing: 2px;
  color: #d9bf88;
}

.details strong {
  font-size: 14px;
}

.explore-btn {
  display: inline-block;
  background: #d9bf88;
  color: #14271e;
  padding: 16px 28px;
  text-decoration: none;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  transition: 0.3s;
}

.explore-btn:hover {
  background: white;
  transform: translateY(-3px);
}

.controls {
  position: absolute;
  right: 7%;
  top: 50%;
  transform: translateY(-50%);
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.controls button {
  width: 48px;
  height: 48px;
  border: 1px solid white;
  background: rgba(0, 0, 0, 0.3);
  color: white;
  font-size: 20px;
  cursor: pointer;
  transition: 0.3s;
}

.controls button:hover {
  background: #d9bf88;
  color: #14271e;
}

.dots {
  position: absolute;
  bottom: 35px;
  left: 10%;
  z-index: 5;
  display: flex;
  gap: 12px;
}

.dot {
  width: 25px;
  height: 4px;
  background: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: 0.3s;
}

.dot.active {
  width: 48px;
  background: #d9bf88;
}

.about {
  text-align: center;
  padding: 75px 10%;
  background: #10231a;
}

.about h2 {
  font-family: 'Oswald', sans-serif;
  font-size: 38px;
  margin: 15px 0;
}

.about p:first-child {
  color: #d9bf88;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
}

.about p:last-child {
  color: #b9c8bd;
  font-size: 14px;
  line-height: 2;
}

footer {
  background: #07130f;
  padding: 25px;
  text-align: center;
  color: #b9c8bd;
  font-size: 11px;
  letter-spacing: 2px;
}

@media (max-width: 768px) {
  .navbar {
    padding: 0 5%;
  }

  .navbar h2 {
    font-size: 15px;
  }

  .navbar span {
    display: none;
  }

  .hero {
    height: 650px;
  }

  .content {
    margin: 0 7%;
    padding-right: 35px;
  }

  .content h1 {
    font-size: 48px;
  }

  .description {
    font-size: 12px;
  }

  .details {
    gap: 25px;
  }

  .controls {
    right: 3%;
    top: auto;
    bottom: 85px;
    transform: none;
    flex-direction: row;
  }

  .controls button {
    width: 38px;
    height: 38px;
  }

  .dots {
    left: 7%;
    bottom: 40px;
  }

  .about h2 {
    font-size: 28px;
  }
}

## app.jsx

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


## OUTPUT


## RESULT
The program for creating Image Carousel using React is executed successfully.
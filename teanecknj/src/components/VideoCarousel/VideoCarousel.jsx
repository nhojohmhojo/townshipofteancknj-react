
import "./video_carousel.css";
import React, { useState, useEffect, useRef } from "react";

// Functions and values
function useSlides() {
  const [slides, setSlides] = useState([]);
  const [dots, setDots] = useState([]);

  const dotsNavRef = useRef(null);
  const trackRef = useRef(null);
  const nextBtnRef = useRef(null);
  const prevBtnRef = useRef(null);

  useEffect(() => {
    if (trackRef.current) {
      setSlides([...trackRef.current.children]);
    }

    if (dotsNavRef.current) {
      setDots([...dotsNavRef.current.children]);
    }
  }, []);

  function hideShowArrows(targetIndex) {
    if (targetIndex === 0) {
      prevBtnRef.current.classList.add("is-hidden");
      nextBtnRef.current.classList.remove("is-hidden");
    } else if (targetIndex === slides.length - 1) {
      nextBtnRef.current.classList.add("is-hidden");
      prevBtnRef.current.classList.remove("is-hidden");
    } else {
      prevBtnRef.current.classList.remove("is-hidden");
      nextBtnRef.current.classList.remove("is-hidden");
    }
  }

  function moveToSlide(direction = null, targetIndex = null) {
    if (!slides.length) return;

    const currentSlide =
      trackRef.current.querySelector(".current-slide");

    const currentIndex = slides.indexOf(currentSlide);

    if (direction === "next") {
      targetIndex = currentIndex + 1;
    } else if (direction === "prev") {
      targetIndex = currentIndex - 1;
    }

    // Prevent moving outside the available slides
    if (targetIndex < 0 || targetIndex >= slides.length) return;

    const targetSlide = slides[targetIndex];

    const currentDot =
      dotsNavRef.current.querySelector(".current-slide");

    const targetDot = dots[targetIndex];

    // Move the carousel track
    trackRef.current.style.transform =
      `translateX(-${targetIndex * 100}%)`;

    // Update active slide and navigation dot
    currentSlide.classList.remove("current-slide");
    targetSlide.classList.add("current-slide");

    currentDot.classList.remove("current-slide");
    targetDot.classList.add("current-slide");

    hideShowArrows(targetIndex);
  }

  function dotNavigation(e) {
    const targetDot = e.target.closest("button");

    if (!targetDot) return;

    const targetIndex = dots.indexOf(targetDot);

    moveToSlide(null, targetIndex);
  }

  return {
    slides,
    moveToSlide,
    dotNavigation,
    dotsNavRef,
    trackRef,
    nextBtnRef,
    prevBtnRef
  };
}

function VideoCarousel() {
  const {
    slides,
    moveToSlide,
    dotNavigation,
    dotsNavRef,
    trackRef,
    nextBtnRef,
    prevBtnRef
  } = useSlides();

  return (
    <>
      <div className="carousel">

        {/* Previous Button */}
        <button
          className="carousel-btn carousel-btn--left is-hidden"
          ref={prevBtnRef}
          onClick={() => moveToSlide("prev")}
        >
          <img
            alt="Previous slide"
            src="/src/assets/images/icons/circle-chevron-left-solid.svg"
          />
        </button>

        {/* Carousel Videos */}
        <div className="carousel-track-container">
          <ul ref={trackRef} className="carousel-track">

            <li className="carousel-slide current-slide">
              <video
                className="carousel-video"
                src="/src/assets/videos/elementary_school.mp4"
                autoPlay
                muted
                loop
              />
            </li>

            <li className="carousel-slide">
              <video
                className="carousel-video"
                src="/src/assets/videos/middle_school.mp4"
                autoPlay
                muted
                loop
              />
            </li>

            <li className="carousel-slide">
              <video
                className="carousel-video"
                src="/src/assets/videos/high_school.mp4"
                autoPlay
                muted
                loop
              />
            </li>

            <li className="carousel-slide">
              <video
                className="carousel-video"
                src="/src/assets/videos/graduation.mp4"
                autoPlay
                muted
                loop
              />
            </li>

          </ul>
        </div>

        {/* Next Button */}
        <button
          className="carousel-btn carousel-btn--right"
          ref={nextBtnRef}
          onClick={() => moveToSlide("next")}
        >
          <img
            alt="Next slide"
            src="/src/assets/images/icons/circle-chevron-right-solid.svg"
          />
        </button>

        {/* Dot Navigation */}
        <div ref={dotsNavRef} className="carousel-nav">
          <button
            className="carousel-indicator current-slide"
            onClick={dotNavigation}
          ></button>

          <button
            className="carousel-indicator"
            onClick={dotNavigation}
          ></button>

          <button
            className="carousel-indicator"
            onClick={dotNavigation}
          ></button>

          <button
            className="carousel-indicator"
            onClick={dotNavigation}
          ></button>
        </div>

      </div>
    </>
  );
}

export default VideoCarousel;

import { useState, useEffect } from "react";
import "./Slider.css";

type Slide = {
  id: number | string;
  image: string;
};

type Props = {
  slides: Slide[];
  interval?: number;
};

export default function Slider({ slides, interval = 3000 }: Props) {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, interval);

    return () => clearInterval(timer);
  }, [interval, slides.length]);

  return (
    <div className="slider-wrap">
      <div className="slider">
        <div
          className="slider-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((s) => (
            <img key={s.id} src={s.image} className="slide" alt="" />
          ))}
        </div>

        <button className="arrow left" onClick={prev}>
          ‹
        </button>
        <button className="arrow right" onClick={next}>
          ›
        </button>
      </div>
    </div>
  );
}
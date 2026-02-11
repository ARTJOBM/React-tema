
import img1 from "./assets/slider/1.jpg";
import img2 from "./assets/slider/2.jpg";
import img3 from "./assets/slider/3.jpg";
import img4 from "./assets/slider/4.jpg";
import img5 from "./assets/slider/5.jpg";
import img6 from "./assets/slider/6.jpg";
import img7 from "./assets/slider/7.jpg";
import img8 from "./assets/slider/8.jpg";
import img9 from "./assets/slider/9.jpg";
import img10 from "./assets/slider/10.jpg";


import { Routes, Route } from "react-router-dom";
import Blog from "./components/Blog/Blog";
import Jobs from "./components/Jobs/Jobs";
import Layout from "./components/Layout/Layout";
import Modal from "./components/Modal/Modal";
import Slider from "./components/Slider/Slider";
import RegisterForm from "./components/RegisterForm/RegisterForm";

import { useState } from "react";
import { ThemeContext } from "./ThemeContext";
import ThemeWrapper from "./components/Theme/Theme";

import "./App.css";

function App() {
  const [open, setOpen] = useState(false);

  const [theme, setTheme] = useState("light");
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const slides = [
    { id: 1, image: img1, alt: "Фото 1" },
    { id: 2, image: img2, alt: "Фото 2" },
    { id: 3, image: img3, alt: "Фото 3" },
    { id: 4, image: img4, alt: "Фото 4" },
    { id: 5, image: img5, alt: "Фото 5" },
    { id: 6, image: img6, alt: "Фото 6" },
    { id: 7, image: img7, alt: "Фото 7" },
    { id: 8, image: img8, alt: "Фото 8" },
    { id: 9, image: img9, alt: "Фото 9" },
    { id: 10, image: img10, alt: "Фото 10" },
  ];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ThemeWrapper theme={theme}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route
              index
              element={
                <>
                  <h1>Главная страница</h1>

                  <button onClick={() => setOpen(true)} className="contact-btn">
                    Связь со мной
                  </button>

                  <div style={{ margin: "15px 0 16px" }}>
                    <Slider slides={slides} />
                  </div>
                </>
              }
            />

            <Route path="jobs" element={<Jobs />} />
            <Route path="blog" element={<Blog />} />
            <Route path="portfolio" element={<h1>Отзывы</h1>} />
            <Route path="register" element={<RegisterForm />} />
          </Route>
        </Routes>

        <Modal open={open} onClose={() => setOpen(false)} />
      </ThemeWrapper>
    </ThemeContext.Provider>
  );
}

export default App;
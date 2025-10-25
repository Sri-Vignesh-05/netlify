"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import styles from "./page.module.css";
import Navbar from "../components/Navbar";
import Carosel from "../components/Carosel";
import { useSearchParams, useRouter } from "next/navigation";

interface Movie {
  _id: string;
  title: string;
  category: string;
  poster?: string;
}

export default function HomePageContent() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [cardsPerView, setCardsPerView] = useState(5);
  const searchParams = useSearchParams();
  const router = useRouter();
  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";

  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/movies");
      setMovies(res.data);
    } catch (err) {
      console.error("Failed to fetch movies:", err);
    }
  };

  useEffect(() => {
    fetchMovies();
    const interval = setInterval(fetchMovies, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1200) setCardsPerView(5);
      else if (window.innerWidth >= 992) setCardsPerView(4);
      else if (window.innerWidth >= 768) setCardsPerView(3);
      else if (window.innerWidth >= 480) setCardsPerView(2);
      else setCardsPerView(1);
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  const filtered = movies.filter((m) => {
    if (q && !m.title.toLowerCase().includes(q.toLowerCase())) return false;
    if (category && m.category !== category) return false;
    return true;
  });

  const categories = Array.from(
    new Set(movies.map((m) => m.category).filter(Boolean))
  );

  const scrollCarousel = (direction: "left" | "right") => {
    const carousel = document.querySelector(`.${styles.carousel}`);
    if (carousel) {
      const cardWidth = carousel.scrollWidth / movies.length;
      const scrollAmount = cardWidth * cardsPerView;
      carousel.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <Navbar />
      <Carosel />
      <div className={styles.container}>
        <div className={styles.categories}>
          <h1>Now Showing</h1>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => router.push(`/?category=${encodeURIComponent(c)}`)}
              className={styles.button1}
            >
              {c}
            </button>
          ))}
        </div>

        <div className={styles.moviesGrid} style={{ position: "relative" }}>
          <button
            className={styles.scrollBtnLeft}
            onClick={() => scrollCarousel("left")}
          >
            ◀
          </button>
          <div className={styles.carousel}>
            {filtered.map((movie) => (
              <div key={movie._id} className={styles.card}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
          <button
            className={styles.scrollBtnRight}
            onClick={() => scrollCarousel("right")}
          >
            ▶
          </button>
        </div>
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Tooltip from "@mui/material/Tooltip";
import { useParams } from "next/navigation";
import axios from "axios";
import styles from "./page.module.css";
import Navbar from "@/components/Navbar";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export default function MovieTheatresPage() {
  const params = useParams();
  const movieId = params?.id;
  const [theatres, setTheatres] = useState<any[]>([]);
  const [movie, setMovie] = useState<any>(null);
  const API = "http://localhost:5000/api";

  useEffect(() => {
    if (!movieId) return;
    const fetch = async () => {
      try {
        const tRes = await axios.get(`${API}/theatres`);
        const mRes = await axios.get(`${API}/movies/${movieId}`);
        setMovie(mRes.data);

        // Filter theatres that have this movie
        const filtered = (tRes.data || []).filter((t: any) =>
          Array.isArray(t.showTimes) &&
          t.showTimes.some((s: any) => {
            const mid = s.movieId && (s.movieId._id || s.movieId);
            return String(mid) === String(movieId);
          })
        );
        setTheatres(filtered);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, [movieId]);

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.heading}>
          Theatres showing - {movie?.title || "Movie"}
        </h1>
        <span className={styles.badge}>{movie?.category || "Movie"}</span>
        &emsp;
        <span className={styles.badge}>{movie?.duration || "Movie"}</span>
        <br />
        <br />

        <div className={styles.list}>
          {theatres.map((t) => (
            <div key={t._id} className={styles.theatre}>
              <div className={styles.theatreRow}>

                <div className={styles.leftSection}>
                  <img src="/cinema.jpg" alt="cinema" className={styles.logo} />
                  <div>
                    <h3>{t.name}</h3>
                    <p className={styles.location}>{t.location}</p>
                  </div>
                </div>
                <button className={styles.likeBtn}>
                  <FavoriteBorderIcon />
                </button>
                <div className={styles.rightSection}>
                  <div className={styles.times}>
                    {(t.showTimes || []).map((s: any, i: number) => (
                      <Tooltip title="Tickets Available" arrow placement="top"  slotProps={{
                        tooltip: {
                          sx: {
                            color: "black",
                            backgroundColor: "white",
                            border: "1px solid gray",
                          },
                        },
                       
                      }}>
                      <div key={i} className={styles.timeBox}>
                        <a
                          href={`/booking/${t._id}?movie=${encodeURIComponent(
                            movie?.title || ""
                          )}&movieId=${encodeURIComponent(
                            movie?._id || movieId
                          )}&time=${encodeURIComponent(s.time)}`}
                          className={styles.timeLink}
                        >
                          {s.time}
                        </a>
                             </div>
                     </Tooltip>
                    ))}
                  </div>
                  <p className={styles.cancel}>Cancellation Available</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

"use client";
import styles from "./TheatreCard.module.css";
import Link from "next/link";

export default function TheatreCard({ theatre }: { theatre: any }) {
  if (!theatre) return null;
  return (
    <div className={styles.card}>
      <h2>{theatre.name}</h2>
      <p>{theatre.location}</p>
      <h4>Show Times</h4>
      <ul>
        {(theatre.showTimes || []).map((s: any, i: number) => {
          const movieId = s.movieId && (s.movieId._id || s.movieId);
          const movieTitle = s.movieId && (s.movieId.title || s.movieId.name || 'Movie');
          const href = movieId ? `/seat-selection/${theatre._id}?movie=${encodeURIComponent(movieTitle)}&movieId=${encodeURIComponent(movieId)}&time=${encodeURIComponent(s.time)}` : undefined;
          return (
            <li key={i}>
              {href ? <a href={href}>{s.time} - {movieTitle}</a> : `${s.time} ${movieTitle ? `- ${movieTitle}` : ''}`}
            </li>
          )
        })}
      </ul>
      <div>
        <Link href="/admin/theatres">Back to list</Link>
      </div>
    </div>
  );
}

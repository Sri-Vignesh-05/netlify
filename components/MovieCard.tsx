"use client";
import styles from "./MovieCard.module.css";
import { useRouter } from "next/navigation";

interface MovieProps {
  movie: any;
}

export default function MovieCard({ movie }: MovieProps) {
  const router = useRouter();

  // Navigate to theatre selection page
  const handleBookNow = () => {
    router.push(`/movies/${movie._id}`);
  };

  
  const rawPoster = movie.poster || movie.posterPath || movie.posterUrl || '';
  const apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/api\/?$/i, '');
  const posterUrl = rawPoster
    ? rawPoster.startsWith('/')
      ? `${apiBase}${rawPoster}`
      : rawPoster
    : '/placeholder.png';

  // add cache-buster so updated uploads appear immediately after change
  const posterSrc = posterUrl + (posterUrl.includes('?') ? '&' : '?') + `t=${Date.now()}`;

  return (
    <div className={styles.card}>
      {/* Movie poster */}
      <img src={posterSrc} alt={movie.title || movie.name} className={styles.poster} />

      {/* Movie info */}
      <div className={styles.info}>
        <h3 className={styles.title}>{movie.title || movie.name}</h3>
        <p className={styles.details}>
          {movie.category} {movie.language ? `| ${movie.language}` : ''}
        </p>
        {/* Booking button */}
        <button onClick={handleBookNow} className={styles.bookBtn}>
          Book Now
        </button>
      </div>
    </div>
  );
}

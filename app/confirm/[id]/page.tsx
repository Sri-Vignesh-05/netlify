"use client";

import { useSearchParams, useParams, useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import styles from "./page.module.css";

export default function ConfirmBooking() {
  const { id } = useParams();
  const search = useSearchParams();
  const movie = search.get("movie");
  const movieId = search.get("movieId");
  const seats = search.get("seats")?.split(",") || [];
  const router = useRouter();

  const [user, setUser] = useState({ name: "", email: "" });

  // ✅ Backend API root
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

  // Handle form changes
  const handleChange = (e: any) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleConfirm = async () => {
    if (!user.name || !user.email) {
      alert("⚠️ Please enter your name and email before confirming.");
      return;
    }

    // Basic validations
    if (!movieId && !movie) {
      alert('Missing movie selection. Please go back and select a movie.');
      return;
    }
    if (!seats || seats.length === 0) {
      alert('Please select at least one seat.');
      return;
    }

    try {
        // If movieId is missing but we have a movie title, resolve it to an ObjectId
        let resolvedMovieId = movieId;
        if (!resolvedMovieId && movie) {
          try {
            const all = await axios.get(`${API}/movies`);
            const found = all.data.find((m: any) => m.title === movie || m.title === decodeURIComponent(movie));
            if (found) resolvedMovieId = found._id;
          } catch (lookupErr) {
            console.warn('Could not resolve movie title to id:', lookupErr);
          }
        }
      // Step 1: Try creating the user
      let resUser;
      try {
        resUser = await axios.post(`${API}/users`, user, {
          headers: { "Content-Type": "application/json" },
        });
      } catch (userErr: any) {
        // If user already exists (duplicate email), fetch it instead
        if (userErr.response?.data?.code === 11000 || userErr.response?.status === 409) {
          console.warn("User already exists, fetching existing record...");
          const existing = await axios.get(`${API}/users/email/${user.email}`);
          resUser = { data: existing.data };
        } else {
          throw userErr;
        }
      }

      // Step 2: Create the booking
      await axios.post(`${API}/bookings`, {
        user: resUser.data._id,
        theatre: id,
        movie: resolvedMovieId || movie,
        seats,
        amount: seats.length * 200,
      });

      alert("✅ Booking Confirmed!");
      router.push("/");
    } catch (err: any) {
      // Better error diagnostics for axios errors
      if (axios.isAxiosError(err)) {
        const info = {
          message: err.message,
          code: err.code,
          config: err.config,
          request: err.request && (err.request._currentUrl || err.request?.responseURL),
          responseData: err.response?.data,
          status: err.response?.status,
        };
        console.error('❌ Axios Error details:', info, err);
        const userMessage = err.response?.data?.message || err.message || 'Network or server error';
        alert('Booking failed: ' + userMessage);
      } else {
        console.error('❌ Unexpected Error:', err);
        alert('Booking failed: ' + String(err));
      }
    }
  };

  return (
    <div className={styles.container}>
      <h1>Confirm Booking</h1>
      <h5>🎬 Movie: {movie}</h5>
      <h5>💺 Seats: {seats.join(", ")}</h5>
      <h5>💰 Total amount: ₹{seats.length * 200}</h5>

      <input
        name="name"
        placeholder="Your name"
        onChange={handleChange}
        className={styles.input}
      />
      <input
        name="email"
        placeholder="Your email"
        onChange={handleChange}
        className={styles.input}
      />

      <button onClick={handleConfirm} className={styles.button}>
        Confirm your booking
      </button>
    </div>
  );
}

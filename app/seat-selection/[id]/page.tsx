"use client";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./page.module.css";
import Navbar from "@/components/Navbar";

export default function SeatSelection() {
  const { id } = useParams();
  const search = useSearchParams();
  const movie = search.get("movie");
  const movieId = search.get("movieId");

  const router = useRouter();
  const [selectedSeats, setSelectedSeats] = useState(1);

  const getVehicleIcon = (seats: number) => {
    if (seats === 1) return "🚲"; // Cycle
    if (seats === 2) return "🏍️"; // Bike
    if (seats === 3) return "🛺"; // Auto
    return "🚗"; // Car for 4+ seats
  };

  const handleSeatSelection = (seats: number) => {
    setSelectedSeats(seats);
  };

  const handleProceed = () => {
    router.push(
      `/booking/${id}?movie=${encodeURIComponent(movie||'')}&movieId=${encodeURIComponent(movieId||'')}&seats=${selectedSeats}`
    );
  };

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.overlay}>
          <div className={styles.seatSelectionModal}>
            <h1 className={styles.title}>How many seats do you need?</h1>
            
            <div className={styles.iconSection}>
              <div className={styles.vehicleIcon}>
                {getVehicleIcon(selectedSeats)}
              </div>
              <div className={styles.seatNumber}>
                {selectedSeats} {selectedSeats === 1 ? 'Seat' : 'Seats'}
              </div>
            </div>

            <div className={styles.buttonGrid}>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  className={`${styles.seatButton} ${
                    selectedSeats === num ? styles.selected : ''
                  }`}
                  onClick={() => handleSeatSelection(num)}
                >
                  {num}
                </button>
              ))}
            </div>

            <button 
              onClick={handleProceed}
              className={styles.proceedButton}
            >
              Proceed to Seat Selection
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

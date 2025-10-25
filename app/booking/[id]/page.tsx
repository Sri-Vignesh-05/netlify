"use client";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "./page.module.css";
import Navbar from "@/components/Navbar";

export default function SeatBooking() {
  const { id } = useParams();
  const search = useSearchParams();
  const movie = search.get("movie");
  const movieId = search.get("movieId");
  const seats = search.get("seats");

  const router = useRouter();

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [showSeatForm, setShowSeatForm] = useState(false);
  const [numberOfSeats, setNumberOfSeats] = useState(1);

  useEffect(() => {
    if (!seats) {
      setShowSeatForm(true);
    }
  }, [seats]);

  const seatRows = {
    A: ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8"],
    B: ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8"],
    C: ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"],
    D: ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9",
       "D10", "D11", "D12", "D13", "D14", "D15", "D16", "D17", "D18",
       "D19", "D20", "D21", "D22", "D23", "D24", "D25", "D26", "D27"]
  };

  const toggleSeat = (s: string) => {
    const maxSeats = parseInt(seats || numberOfSeats.toString());
    setSelectedSeats((prev) => {
      if (prev.includes(s)) {
        return prev.filter((x) => x !== s);
      } else if (prev.length < maxSeats) {
        return [...prev, s];
      }
      return prev;
    });
  };

  const getVehicleIcon = (seats: number) => {
    if (seats === 1) return "🚲"; // Cycle
    if (seats === 2) return "🏍️"; // Bike
    if (seats === 3) return "🛺"; // Auto
    return "🚗"; // Car for 4+ seats
  };

  const handleSeatSelection = (seats: number) => {
    setNumberOfSeats(seats);
  };

  const handleProceed = () => {
    setShowSeatForm(false);
  };

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        {showSeatForm ? (
          <div className={styles.overlay}>
            <div className={styles.seatSelectionModal}>
              <h1 className={styles.title}>How many seats do you need?</h1>
              
              <div className={styles.iconSection}>
                <div className={styles.vehicleIcon}>
                  {getVehicleIcon(numberOfSeats)}
                </div>
                <div className={styles.seatNumber}>
                  {numberOfSeats} {numberOfSeats === 1 ? 'Seat' : 'Seats'}
                </div>
              </div>

              <div className={styles.buttonGrid}>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    className={`${styles.seatButton} ${
                      numberOfSeats === num ? styles.selected : ''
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
        ) : (
          <>
            <h1>Select your seats</h1>
            <div className={styles.seatInfo}>
              <p>₹200 per seat</p>
              <p>Selected: {selectedSeats.length}/{seats || numberOfSeats} seats</p>
            </div>
            <div className={styles.seatLayout}>
              {Object.entries(seatRows).map(([row, seats]) => (
                <div key={row} className={styles.row}>
                  <div className={styles.rowLabel}>{row}</div>
                  <div className={styles.seatBlock}>
                    {seats.slice(0, 4).map((s) => (
                      <button
                        key={s}
                        className={`${styles.seat} ${
                          selectedSeats.includes(s) ? styles.selected : ""
                        }`}
                        onClick={() => toggleSeat(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  {/* Center gap */}
                  <div className={styles.aisle}></div>

                  {/* Right seats */}
                  <div className={styles.seatBlock}>
                    {seats.slice(4).map((s) => (
                      <button
                        key={s}
                        className={`${styles.seat} ${
                          selectedSeats.includes(s) ? styles.selected : ""
                        }`}
                        onClick={() => toggleSeat(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <img src="/screen.jpg" alt="Screen image" className={styles.screen} />
            <button
              onClick={() =>
                router.push(
                  `/confirm/${id}?movie=${encodeURIComponent(movie||'')}&movieId=${encodeURIComponent(movieId||'')}&seats=${selectedSeats.join(",")}`
                )
              }
              className={styles.confirm}
            >
              Confirm Selection
            </button>
          </>
        )}
      </div>
    </>
  );
}

"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./page.module.css";

interface User {
  _id: string;
  name: string;
  email: string;
  bookings?: Booking[];
}

interface Booking {
  _id: string;
  seats: string[];
  amount: number;
  user: string;
  movie: {
    _id: string;
    title: string;
  };
  theatre: {
    _id: string;
    name: string;
  };
  createdAt: string;
}

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const API = "http://localhost:5000/api";

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, bookingsRes] = await Promise.all([
        axios.get(`${API}/users`),
        axios.get(`${API}/bookings`)
      ]);
      
      setUsers(usersRes.data || []);
      setBookings(bookingsRes.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getUserBookings = (userId: string) => {
    return bookings.filter(booking => booking.user === userId);
  };

  const getTotalSeats = (userId: string) => {
    const userBookings = getUserBookings(userId);
    return userBookings.reduce((total, booking) => total + booking.seats.length, 0);
  };

  const getTotalAmount = (userId: string) => {
    const userBookings = getUserBookings(userId);
    return userBookings.reduce((total, booking) => total + booking.amount, 0);
  };

  const getLatestBooking = (userId: string) => {
    const userBookings = getUserBookings(userId);
    if (userBookings.length === 0) return null;
    return userBookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
  };

  if (loading) {
    return (
      <div className={styles.content}>
        <div className={styles.loading}>Loading users...</div>
      </div>
    );
  }

  return (
    <div className={styles.content}>
        <div className={styles.header}>
          <h1>User Management</h1>
          <p>View user information and booking details</p>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <h3>Total Users</h3>
            <p className={styles.statNumber}>{users.length}</p>
          </div>
          <div className={styles.statCard}>
            <h3>Total Bookings</h3>
            <p className={styles.statNumber}>{bookings.length}</p>
          </div>
          <div className={styles.statCard}>
            <h3>Total Revenue</h3>
            <p className={styles.statNumber}>₹{bookings.reduce((total, booking) => total + booking.amount, 0)}</p>
          </div>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead className={styles.thead}>
              <tr>
                <th>User Name</th>
                <th>Email</th>
                <th>Seats Booked</th>
                <th>Total Amount</th>
                <th>Latest Movie</th>
                <th>Latest Theatre</th>
                <th>Last Booking</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className={styles.tbody}>
              {users.map((user) => {
                const latestBooking = getLatestBooking(user._id);
                return (
                  <tr key={user._id}>
                    <td className={styles.userName}>{user.name}</td>
                    <td className={styles.userEmail}>{user.email}</td>
                    <td className={styles.seatsCount}>{getTotalSeats(user._id)}</td>
                    <td className={styles.amount}>₹{getTotalAmount(user._id)}</td>
                    <td className={styles.movieName}>
                      {latestBooking ? latestBooking.movie.title : "No bookings"}
                    </td>
                    <td className={styles.theatreName}>
                      {latestBooking ? latestBooking.theatre.name : "No bookings"}
                    </td>
                    <td className={styles.lastBooking}>
                      {latestBooking 
                        ? new Date(latestBooking.createdAt).toLocaleDateString()
                        : "No bookings"
                      }
                    </td>
                    <td className={styles.actions}>
                      <button 
                        className={styles.viewButton}
                        onClick={() => {
                          // TODO: Implement view user details modal
                          console.log("View user details:", user._id);
                        }}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {users.length === 0 && (
          <div className={styles.emptyState}>
            <h3>No users found</h3>
            <p>No users have registered yet.</p>
          </div>
        )}
    </div>
  );
}

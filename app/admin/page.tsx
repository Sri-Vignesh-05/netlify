
import Link from "next/link";
import styles from "./page.module.css";

export default function AdminIndex() {
  return (
    <div className={styles.content}>
      <div className={styles.header}>
        <h1>Admin Dashboard</h1>
        <p>Manage your BookMyShow application from here</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>🎬</div>
          <h3>Movies</h3>
          <p>Manage movie catalog</p>
          <Link href="/admin/movies" className={styles.cardLink}>
            Manage Movies
          </Link>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>🏢</div>
          <h3>Theatres</h3>
          <p>Manage theatre locations</p>
          <Link href="/admin/theatres" className={styles.cardLink}>
            Manage Theatres
          </Link>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>👥</div>
          <h3>Users</h3>
          <p>View user bookings & data</p>
          <Link href="/admin/users" className={styles.cardLink}>
            Manage Users
          </Link>
        </div>
      </div>

      <div className={styles.quickActions}>
        <h2>Quick Actions</h2>
        <div className={styles.actionButtons}>
          <Link href="/admin/movies" className={styles.actionButton}>
            <span className={styles.buttonIcon}>➕</span>
            Add New Movie
          </Link>
          <Link href="/admin/theatres" className={styles.actionButton}>
            <span className={styles.buttonIcon}>🏢</span>
            Add New Theatre
          </Link>
          <Link href="/admin/users" className={styles.actionButton}>
            <span className={styles.buttonIcon}>📊</span>
            View Analytics
          </Link>
        </div>
      </div>
    </div>
  );
}

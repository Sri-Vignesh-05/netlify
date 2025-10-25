import styles from "./Sidebar.module.css";
import Link from "next/link";

export default function Sidebar(){
    return(
        <div className={styles.sidebar}>
            <h2 className={styles.title}>Admin panel</h2>
            <Link href="/admin/movies" className={styles.link}>Movies</Link><br />
            <Link href="/admin/theatres" className={styles.link}>Theatres</Link><br />
            <Link href="/admin/users" className={styles.link}>Users</Link>
        </div>
    )
}
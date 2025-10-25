"use client";
import styles from "./Navbar.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
    const [q, setQ] = useState("");
    const router = useRouter();
    const onSearch = (e: any) => {
      e.preventDefault();
      router.push(`/?q=${encodeURIComponent(q)}`);
    };
    const home =(e:any) => {
e.preventDefault();
    router.push('/')
    }
    const [location, setLocation] = useState("");
    const locations = ["coimbatore", "Chennai", "Madurai", "Trichy", "Salem", "Ramanathapuram", "Sivagangai", "Tripur", "Erode"]

    return(
        <>
       <nav className={styles.navbar}>
      <img src="/logo.jpg" alt="Book my show" height="30px" width="110px" onClick={home} />
      <form onSubmit={onSearch} className={styles.searchForm}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search movies..."
          className={styles.searchInput}
        />
      </form>
    <div  >
      <label htmlFor="location" className={styles.nav1} >
        {location}
      </label>

      <select
        id="location"
        value={""}
        onChange={(e) => setLocation(e.target.value)}
        style={{width:"30px", border:"none", outline:"none"}}
      >
        <option value=""></option>
        {locations.map((city) => (
          <option key={city} value={city} style={{color:'black'}}>
           {city}
          </option>
        ))}
      </select>&emsp;&emsp;
      <button className={styles.button}>Sign in</button>&emsp;&emsp;
      <button style={{backgroundColor:"white",
         outline:"none",
          border:"none", fontSize:"20px"}}>☰</button>
    </div>
    </nav>
     <div className={styles.lowerNav}>
        <div className={styles.lowerNavLeft}>
          <span className={styles.lowerLink}>Movies</span>
          <span className={styles.lowerLink}>Events</span>
          <span className={styles.lowerLink}>Stream</span>
          <span className={styles.lowerLink}>Play</span>
          <span className={styles.lowerLink}>Offers</span>
          <span className={styles.lowerLink}>Gift Cards</span>
           <span className={styles.lowerLink}>Play</span>
          <span className={styles.lowerLink}>Offers</span>
          <span className={styles.lowerLink}>Gift Cards</span>
        </div>
      </div>
    </>
    )
}
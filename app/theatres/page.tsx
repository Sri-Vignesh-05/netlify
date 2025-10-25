"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import TheatreCard from "@/components/TheatreCard";
import styles from "../movies/[id]/page.module.css";

export default function TheatresList(){
  const [theatres, setTheatres] = useState<any[]>([]);
  const API = 'http://localhost:5000/api';
  useEffect(()=>{
    axios.get(`${API}/theatres`).then(res=>setTheatres(res.data||[])).catch(console.error);
  },[]);

  return (
    <div className={styles.container}>
      <h1>Theatres</h1>
      <div className={styles.list}>
        {theatres.map(t=> <TheatreCard key={t._id} theatre={t} />)}
      </div>
    </div>
  )
}

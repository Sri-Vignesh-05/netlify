"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminTheatreDetail(){
  const params = useParams();
  const id = params?.id;
  const [theatre, setTheatre] = useState<any>(null);
  const [movies, setMovies] = useState<any[]>([]);
  const [newMovieId, setNewMovieId] = useState<string>("");
  const [newTime, setNewTime] = useState<string>("");
  const API = 'http://localhost:5000/api';

  useEffect(()=>{
    if(!id) return;
    axios.get(`${API}/theatres/${id}`).then(res=>setTheatre(res.data)).catch(console.error);
    axios.get(`${API}/movies`).then(res=>setMovies(res.data||[])).catch(()=>setMovies([]));
  },[id]);

  const addShowTime = async() =>{
    if(!newMovieId || !newTime) return alert('Select movie and time');
    const updated = {
      ...theatre,
      showTimes: [...(theatre.showTimes || []), { movieId: newMovieId, time: newTime }]
    };
    try{
      const res = await axios.put(`${API}/theatres/${id}`, updated);
      setTheatre(res.data);
      setNewMovieId(''); setNewTime('');
    }catch(err){ console.error(err); alert('Failed to add showtime') }
  }

  const removeShowTime = async(index:number) =>{
    const updated = { ...theatre, showTimes: (theatre.showTimes||[]).filter((_:any,i:number)=>i!==index)};
    try{
      const res = await axios.put(`${API}/theatres/${id}`, updated);
      setTheatre(res.data);
    }catch(err){ console.error(err); alert('Failed to remove showtime') }
  }

  if(!theatre) return <div style={{padding:20}}>Loading...</div>

  return (
    <div style={{padding:20}}>
      <h1>{theatre.name}</h1>
      <p>{theatre.location}</p>

      <h3>Show Times</h3>
      <ul>
        {(theatre.showTimes || []).map((s:any, i:number)=> (
          <li key={i}>{s.time} - {s.movieId && (s.movieId.title || s.movieId)} <button onClick={()=>removeShowTime(i)}>Remove</button></li>
        ))}
      </ul>

      <h4>Add Show Time</h4>
      <select value={newMovieId} onChange={(e)=>setNewMovieId(e.target.value)}>
        <option value="">Select movie</option>
        {movies.map(m=> <option key={m._id} value={m._id}>{m.title || m.name}</option>)}
      </select>
      <input placeholder="Time (e.g. 18:30)" value={newTime} onChange={(e)=>setNewTime(e.target.value)} />
      <button onClick={addShowTime}>Add</button>
    </div>
  )
}

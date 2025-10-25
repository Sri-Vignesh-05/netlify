"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./page.module.css"

interface Movie {
  _id?: string;
  title: string;
  description: string;
  poster?: string;
  duration: string;
  category: string;
}

export default function AdminMoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [newMovie, setNewMovie] = useState<Partial<Movie>>({
    title: "",
    description: "",
    duration: '',
    category: "",
  });
  const [posterFile, setPosterFile] = useState<File | null>(null);


  const API = "http://localhost:5000/api/movies";

  const fetchMovies = async () => {
    const res = await axios.get(API);
    setMovies(res.data);
  };

  useEffect(() => {
    fetchMovies();
  }, []);


  const handleAdd = async () => {
    try {
      const form = new FormData();
      form.append('title', newMovie.title || '');
      form.append('description', newMovie.description || '');
      form.append('duration', String(newMovie.duration || 0));
      form.append('category', newMovie.category || '');
      if (posterFile) form.append('poster', posterFile);

      await axios.post(API, form, { headers: { 'Content-Type': 'multipart/form-data' } });
      setNewMovie({ title: '', description: '', duration: '', category: '' });
      setPosterFile(null);
      fetchMovies(); 
    } catch (err) {
      console.error(err);
      alert('Failed to add movie');
    }
  };
  

  // Delete a movie
  const handleDelete = async (id: string) => {
    await axios.delete(`${API}/${id}`);
    fetchMovies(); 
  };

  return (
    <div className={styles.content}>
        <div className={styles.header}>
          <h1>Manage Movies</h1>
          <p>Add, edit, and manage movie information</p>
        </div>

        <div className={styles.formContainer}>
          <h3>Add New Movie</h3>
          <div className={styles.form}>
            <input
              placeholder="Title"
              value={newMovie.title || ''}
              onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
              className={styles.input}
            />
            <input
              placeholder="Description"
              value={newMovie.description || ''}
              onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
              className={styles.input}
            />
            <input
              type="text"
              placeholder="Duration eg: 2 hrs 30 mins"
              value={newMovie.duration || ''}
              onChange={(e) => setNewMovie({ ...newMovie, duration: e.target.value })}
              className={styles.input}
            />
            <input
              placeholder="Category"
              value={newMovie.category || ''}
              onChange={(e) => setNewMovie({ ...newMovie, category: e.target.value })}
              className={styles.input}
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPosterFile(e.target.files ? e.target.files[0] : null)}
              className={styles.fileInput}
            />
            <button onClick={handleAdd} className={styles.addButton}>Add Movie</button>
          </div>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead className={styles.thead}>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Category</th>
                <th>Duration</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className={styles.tbody}>
              {movies.map((m) => (
                <tr key={m._id}>
                  <td className={styles.movieTitle}>{m.title}</td>
                  <td className={styles.movieDescription}>{m.description}</td>
                  <td className={styles.movieCategory}>{m.category}</td>
                  <td className={styles.movieDuration}>{m.duration}</td>
                  <td className={styles.actions}>
                    <button 
                      onClick={() => handleDelete(m._id!)} 
                      className={styles.deleteButton}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {movies.length === 0 && (
          <div className={styles.emptyState}>
            <h3>No movies found</h3>
            <p>Add your first movie to get started.</p>
          </div>
        )}
    </div>
  );
}

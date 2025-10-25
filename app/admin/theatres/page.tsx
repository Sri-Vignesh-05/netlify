"use client"

import styles from "./page.module.css"
import { useEffect, useState } from "react";
import axios from "axios";

interface Theatre {
  _id?: string;
  name: string;
  location: string;
}

export default function AdminTheatres() {
  const [theatres, setTheatres] = useState<Theatre[]>([]);
  const [newTheatre, setNewTheatre] = useState<Partial<Theatre>>({ name: "", location: "" });
  const API = "http://localhost:5000/api/theatres";

  const fetchTheatres = async () => {
    const res = await axios.get(API);
    setTheatres(res.data || []);
  };

  useEffect(() => {
    fetchTheatres();
  }, []);

  const handleAdd = async () => {
    await axios.post(API, newTheatre);
    setNewTheatre({ name: "", location: "" });
    fetchTheatres();
  };

  const handleDelete = async (id: string) => {
    await axios.delete(`${API}/${id}`);
    fetchTheatres();
  };

  return (
    <div className={styles.content}>
      <div className={styles.header}>
        <h1>Manage Theatres</h1>
        <p>Add, edit, and manage theatre locations</p>
      </div>

      <div className={styles.formContainer}>
        <h3>Add New Theatre</h3>
        <div className={styles.form}>
          <input 
            placeholder="Theatre Name" 
            value={newTheatre.name || ''} 
            onChange={(e) => setNewTheatre({ ...newTheatre, name: e.target.value })}
            className={styles.input}
          />
          <input 
            placeholder="Location" 
            value={newTheatre.location || ''} 
            onChange={(e) => setNewTheatre({ ...newTheatre, location: e.target.value })}
            className={styles.input}
          />
          <button onClick={handleAdd} className={styles.addButton}>Add Theatre</button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Manage</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {theatres.map(t => (
              <tr key={t._id}>
                <td className={styles.theatreName}>{t.name}</td>
                <td className={styles.theatreLocation}>{t.location}</td>
                <td className={styles.manageLink}>
                  <a href={`/admin/theatres/${t._id}`} className={styles.link}>Manage</a>
                </td>
                <td className={styles.actions}>
                  <button 
                    onClick={() => handleDelete(t._id!)} 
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

      {theatres.length === 0 && (
        <div className={styles.emptyState}>
          <h3>No theatres found</h3>
          <p>Add your first theatre to get started.</p>
        </div>
      )}
    </div>
  )
}
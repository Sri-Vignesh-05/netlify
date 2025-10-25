"use client";
import styles from "./Table.module.css";

interface TableProps {
  columns: string[]; // column names (e.g., ["Name", "Category"])
  data: any[];       // array of objects
  onEdit?: (item: any) => void;   // edit handler
  onDelete?: (id: string) => void; // delete handler
}

export default function Table({ columns, data, onEdit, onDelete }: TableProps) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          {columns.map((col, index) => (
            <th key={index}>{col}</th>
          ))}
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data && data.length > 0 ? (
          data.map((item, i) => (
            <tr key={i}>
              {columns.map((col, index) => (
                <td key={index}>{item[col.toLowerCase()]}</td>
              ))}
              <td>
                <button
                  className={styles.editBtn}
                  onClick={() => onEdit && onEdit(item)}
                >
                  Edit
                </button>
                <button
                  className={styles.deleteBtn}
                  onClick={() => onDelete && onDelete(item._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length + 1}>No data available</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

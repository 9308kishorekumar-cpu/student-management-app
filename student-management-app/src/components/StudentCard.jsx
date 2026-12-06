export default function StudentCard({ student, isEditing, onEdit, onDelete }) {
  const initial = student.name.charAt(0).toUpperCase();

  return (
    <li className={`student-card ${isEditing ? 'editing' : ''}`}>
      <div className="avatar">{initial}</div>

      <div className="student-info">
        <h3>{student.name}</h3>
        <p>{student.email}</p>
        <p>{student.phone}</p>
      </div>

      <div className="card-actions">
        <button className="btn btn-small btn-outline" onClick={() => onEdit(student)}>
          Edit
        </button>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(student.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

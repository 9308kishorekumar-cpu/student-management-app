import StudentCard from './StudentCard.jsx';

export default function StudentList({ students, totalCount, editingId, onEdit, onDelete }) {
  // Different empty messages: nothing registered yet vs. search found nothing
  if (totalCount === 0) {
    return <p className="empty">No students registered yet. Use the form to add the first one.</p>;
  }
  if (students.length === 0) {
    return <p className="empty">No students match your search.</p>;
  }

  return (
    <ul className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          isEditing={student.id === editingId}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

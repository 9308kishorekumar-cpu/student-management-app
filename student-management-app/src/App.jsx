import { useEffect, useMemo, useState } from 'react';
import StudentForm from './components/StudentForm.jsx';
import SearchBar from './components/SearchBar.jsx';
import StudentList from './components/StudentList.jsx';

const STORAGE_KEY = 'students';

// Read saved students from the browser once, when the app first loads
function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function App() {
  // ---------- STATE ----------
  const [students, setStudents] = useState(loadStudents); // all student records
  const [editingStudent, setEditingStudent] = useState(null); // student being edited (or null)
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Save to localStorage every time the students list changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  // ---------- CRUD HANDLERS ----------
  const addStudent = (data) => {
    const newStudent = { ...data, id: Date.now().toString(), createdAt: Date.now() };
    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (id, data) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
    setEditingStudent(null);
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    // If the student being edited is deleted, close the edit mode
    if (editingStudent && editingStudent.id === id) setEditingStudent(null);
  };

  // ---------- SEARCH + SORT ----------
  const visibleStudents = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    const filtered = students.filter(
      (s) =>
        s.name.toLowerCase().includes(term) ||
        s.email.toLowerCase().includes(term) ||
        s.phone.includes(term)
    );

    const sorted = [...filtered];
    if (sortBy === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') sorted.sort((a, b) => b.name.localeCompare(a.name));
    if (sortBy === 'newest') sorted.sort((a, b) => b.createdAt - a.createdAt);
    if (sortBy === 'oldest') sorted.sort((a, b) => a.createdAt - b.createdAt);
    return sorted;
  }, [students, searchTerm, sortBy]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>
            Student <span>Management</span>
          </h1>
          <p>Register, search, edit and delete student records.</p>
        </div>
      </header>

      <main className="container layout">
        <section className="panel form-panel">
          <StudentForm
            key={editingStudent ? editingStudent.id : 'new'}
            students={students}
            editingStudent={editingStudent}
            onAdd={addStudent}
            onUpdate={updateStudent}
            onCancel={() => setEditingStudent(null)}
          />
        </section>

        <section className="panel list-panel">
          <div className="list-top">
            <h2>
              Students <span className="count">{students.length}</span>
            </h2>
          </div>

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          <StudentList
            students={visibleStudents}
            totalCount={students.length}
            editingId={editingStudent ? editingStudent.id : null}
            onEdit={setEditingStudent}
            onDelete={deleteStudent}
          />
        </section>
      </main>

      <footer className="app-footer">Built with React &middot; Data is saved in your browser</footer>
    </div>
  );
}

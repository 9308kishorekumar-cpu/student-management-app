import { useState } from 'react';

const emptyForm = { name: '', email: '', phone: '' };

// Validation rules live in one function so they are easy to read and change
function validate(values, students, editingId) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim().toLowerCase();
  const phone = values.phone.trim();

  if (!name) errors.name = 'Name is required.';
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.';
  else if (!/^[A-Za-z .'-]+$/.test(name)) errors.name = 'Name can only contain letters and spaces.';

  if (!email) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  else if (students.some((s) => s.id !== editingId && s.email.toLowerCase() === email))
    errors.email = 'This email is already registered.';

  if (!phone) errors.phone = 'Phone number is required.';
  else if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = 'Enter a valid 10-digit mobile number.';
  else if (students.some((s) => s.id !== editingId && s.phone === phone))
    errors.phone = 'This phone number is already registered.';

  return errors;
}

// Props: students (for duplicate checks), editingStudent (null when adding),
// onAdd / onUpdate / onCancel (functions passed down from App)
export default function StudentForm({ students, editingStudent, onAdd, onUpdate, onCancel }) {
  const isEditing = Boolean(editingStudent);

  // Form state. When editing, start with that student's data.
  const [values, setValues] = useState(
    editingStudent
      ? { name: editingStudent.name, email: editingStudent.email, phone: editingStudent.phone }
      : emptyForm
  );
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear the error of the field being typed in
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    setSaved('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const foundErrors = validate(values, students, editingStudent?.id);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return; // stop if any error

    const cleaned = {
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
    };

    if (isEditing) {
      onUpdate(editingStudent.id, cleaned);
    } else {
      onAdd(cleaned);
      setValues(emptyForm);
      setSaved('Student registered successfully!');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>{isEditing ? 'Edit Student' : 'Register Student'}</h2>

      <div className={`field ${errors.name ? 'invalid' : ''}`}>
        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" type="text" placeholder="e.g. Kishore Kumar" value={values.name} onChange={handleChange} />
        <small className="error">{errors.name}</small>
      </div>

      <div className={`field ${errors.email ? 'invalid' : ''}`}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" value={values.email} onChange={handleChange} />
        <small className="error">{errors.email}</small>
      </div>

      <div className={`field ${errors.phone ? 'invalid' : ''}`}>
        <label htmlFor="phone">Phone Number</label>
        <input id="phone" name="phone" type="tel" inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" value={values.phone} onChange={handleChange} />
        <small className="error">{errors.phone}</small>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update Student' : 'Register Student'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      {saved && <p className="success" role="status">{saved}</p>}
    </form>
  );
}

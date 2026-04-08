import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'
import EntityModal from './EntityModal'

function StudentsDirectory() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [editId, setEditId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const apiUrl = 'http://localhost:5084/api/students';

  const fetchStudents = () => {
    fetch(apiUrl)
      .then(response => response.json())
      .then(data => setStudents(data))
      .catch(error => console.error("Error loading students:", error));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const resetForm = () => {
    setName("");
    setGrade("");
    setEditId(null);
    setIsActive(true);
    setIsModalOpen(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const studentData = { name, grade, isActive, dateOfBirth: new Date().toISOString() };
    const method = editId ? "PUT" : "POST";
    const url = editId ? `${apiUrl}/${editId}` : apiUrl;

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData)
    })
    .then(response => response.json())
    .then(() => {
       resetForm();
       fetchStudents();
       Swal.fire({
         title: 'Success!',
         text: editId ? 'Student record updated.' : 'New student added.',
         icon: 'success',
         width: '300px',
         timer: 2000,
         showConfirmButton: false
       });
    });
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setGrade(student.grade);
    setIsActive(student.isActive ?? true);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you absolutely sure?',
      text: "This student will be permanently removed.",
      icon: 'warning',
      width: '450px',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, remove them'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`${apiUrl}/${id}`, { method: "DELETE" })
        .then(() => {
            fetchStudents();
            Swal.fire('Deleted!', 'The record has been removed.', 'success');
        });
      }
    });
  };

  return (
    <div className="main-wrapper">
      <header className="top-banner">
        <div className="banner-title-area">
          <h1>Students Directory</h1>
          <p>Manage and view all students currently enrolled.</p>
        </div>

        <div className="banner-right">
          <button className="btn-primary" onClick={() => { resetForm(); setIsModalOpen(true); }}>
            + Add Student
          </button>
        </div>
      </header>

      <main className="main-content">
        <EntityModal 
          isOpen={isModalOpen}
          onClose={resetForm}
          onSave={handleSave}
          title={editId ? "Edit Student Details" : "Add New Student"}
          name={name}
          setName={setName}
          secondFieldLabel="Grade Level"
          secondFieldValue={grade}
          setSecondFieldValue={setGrade}
          isActive={isActive}
          setIsActive={setIsActive}
          isEdit={!!editId}
        />

        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <h3 style={{ padding: '24px 24px 16px 24px', margin: 0 }}>Enrolled Students ({students.length})</h3>
          {students.length === 0 ? (
            <p style={{ padding: '0 24px 24px' }}>No students have been enrolled yet.</p>
          ) : (
            <div className="modern-table-wrapper" style={{ border: 'none', borderRadius: '0', borderTop: '1px solid var(--card-border)' }}>
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Student Name</th>
                    <th>Grade Level</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td style={{ color: 'var(--text-muted)' }}>#{student.id?.toString().padStart(4, '0') || '0000'}</td>
                      <td style={{ fontWeight: 500 }}>{student.name}</td>
                      <td><span className="badge">{student.grade}</span></td>
                      <td>
                        {student.isActive ? (
                          <span className="badge" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>Active</span>
                        ) : (
                          <span className="badge" style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>Inactive</span>
                        )}
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="btn-icon edit" title="Edit" onClick={() => handleEdit(student)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                          </button>
                          <button className="btn-icon delete" title="Delete" onClick={() => handleDelete(student.id)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default StudentsDirectory;

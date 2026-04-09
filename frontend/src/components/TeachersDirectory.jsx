import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'
import EntityModal from './EntityModal'
import LoadingState from './LoadingState'
import apiRequest from '../api';

function TeachersDirectory() {
  const [teachers, setTeachers] = useState([]);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [editId, setEditId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const apiUrl = 'http://localhost:5084/api/teachers';

  const fetchTeachers = async () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const response = await apiRequest('/teachers');

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setTeachers(data);
    } catch (error) {
      console.error("Error loading teachers:", error);
      setLoadError("Unable to load teachers right now. Please check the server connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const resetForm = () => {
    setName("");
    setSubject("");
    setEditId(null);
    setIsActive(true);
    setIsModalOpen(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const teacherData = { name, subject, isActive, dateOfBirth: new Date().toISOString() };
    const method = editId ? "PUT" : "POST";
    const url = editId ? `${apiUrl}/${editId}` : apiUrl;

    try {
      setIsLoading(true);
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teacherData)
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      await response.json();
      resetForm();
      await fetchTeachers();
      Swal.fire({
        title: 'Success!',
        text: editId ? 'Teacher record updated.' : 'New teacher added.',
        icon: 'success',
        width: '300px',
        timer: 2000,
        showConfirmButton: false
      });
    } catch (error) {
      console.error("Error saving teacher:", error);
      setIsLoading(false);
      Swal.fire('Unable to save', 'The teacher record could not be saved. Please try again.', 'error');
    }
  };

  const handleEdit = (teacher) => {
    setEditId(teacher.id);
    setName(teacher.name);
    setSubject(teacher.subject);
    setIsActive(teacher.isActive ?? true);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you absolutely sure?',
      text: "This teacher will be permanently removed.",
      icon: 'warning',
      width: '450px',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, remove them'
    }).then((result) => {
      if (result.isConfirmed) {
        setIsLoading(true);
        fetch(`${apiUrl}/${id}`, { method: "DELETE" })
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
          }

          return fetchTeachers();
        })
        .then(() => {
          Swal.fire('Deleted!', 'The record has been removed.', 'success');
        })
        .catch((error) => {
          console.error("Error deleting teacher:", error);
          setIsLoading(false);
          Swal.fire('Unable to delete', 'The teacher record could not be removed. Please try again.', 'error');
        });
      }
    });
  };

  return (
    <div className="main-wrapper">
      <header className="top-banner">
        <div className="banner-title-area">
          <h1>Teachers Directory</h1>
          <p>Manage and view all faculty members and staff.</p>
        </div>

        <div className="banner-right">
          <button className="btn-primary" onClick={() => { resetForm(); setIsModalOpen(true); }}>
            + Add Teacher
          </button>
        </div>
      </header>

      <main className="main-content">
        <EntityModal 
          isOpen={isModalOpen}
          onClose={resetForm}
          onSave={handleSave}
          title={editId ? "Edit Teacher Details" : "Add New Teacher"}
          name={name}
          setName={setName}
          secondFieldLabel="Specialization / Subject"
          secondFieldValue={subject}
          setSecondFieldValue={setSubject}
          isActive={isActive}
          setIsActive={setIsActive}
          isEdit={!!editId}
        />

        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <h3 style={{ padding: '24px 24px 16px 24px', margin: 0 }}>Staff members ({teachers.length})</h3>
          {isLoading ? (
            <LoadingState message="Loading teachers from the database..." />
          ) : loadError ? (
            <p style={{ padding: '0 24px 24px', color: '#b91c1c' }}>{loadError}</p>
          ) : teachers.length === 0 ? (
            <p style={{ padding: '0 24px 24px' }}>No teachers found.</p>
          ) : (
            <div className="modern-table-wrapper" style={{ border: 'none', borderRadius: '0', borderTop: '1px solid var(--card-border)' }}>
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Full Name</th>
                    <th>Subject</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map((teacher) => (
                    <tr key={teacher.id}>
                      <td style={{ color: 'var(--text-muted)' }}>#{teacher.id?.toString().padStart(4, '0') || '0000'}</td>
                      <td style={{ fontWeight: 500 }}>{teacher.name}</td>
                      <td><span className="badge">{teacher.subject}</span></td>
                      <td>
                        {teacher.isActive ? (
                          <span className="badge" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>Active</span>
                        ) : (
                          <span className="badge" style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>Inactive</span>
                        )}
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="btn-icon edit" title="Edit" onClick={() => handleEdit(teacher)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                          </button>
                          <button className="btn-icon delete" title="Delete" onClick={() => handleDelete(teacher.id)}>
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

export default TeachersDirectory;

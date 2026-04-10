import { useState } from 'react'
import Swal from 'sweetalert2'
import { useClassesQuery, useDeleteClassMutation, useSaveClassMutation } from '../hooks/useSchoolData'
import LoadingState from './LoadingState'
import ActionDropdown from './ActionDropdown'

function ClassesDirectory() {
  const [name, setName] = useState('')
  const [section, setSection] = useState('')
  const [capacity, setCapacity] = useState('')
  const [classTeacherId, setClassTeacherId] = useState('')
  const [academicYear, setAcademicYear] = useState('')
  const [editId, setEditId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { data: classes = [], isLoading, error } = useClassesQuery()
  const saveClassMutation = useSaveClassMutation()
  const deleteClassMutation = useDeleteClassMutation()
  const isBusy = isLoading || saveClassMutation.isPending || deleteClassMutation.isPending
  const loadError = error?.message || ''

  const resetForm = () => {
    setName('')
    setSection('')
    setCapacity('')
    setClassTeacherId('')
    setAcademicYear('')
    setEditId(null)
    setIsModalOpen(false)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    const classData = {
      name,
      section,
      capacity: Number(capacity),
      classTeacherId: classTeacherId ? Number(classTeacherId) : null,
      academicYear,
    }

    try {
      await saveClassMutation.mutateAsync({ id: editId, payload: classData })
      resetForm()
      Swal.fire({
        title: 'Success!',
        text: editId ? 'Class record updated.' : 'New class added.',
        icon: 'success',
        width: '300px',
        timer: 2000,
        showConfirmButton: false,
      })
    } catch (mutationError) {
      console.error('Error saving class:', mutationError)
      Swal.fire('Unable to save', 'The class record could not be saved. Please try again.', 'error')
    }
  }

  const handleEdit = (classItem) => {
    setEditId(classItem.id)
    setName(classItem.name ?? '')
    setSection(classItem.section ?? '')
    setCapacity(classItem.capacity?.toString() ?? '')
    setClassTeacherId(classItem.classTeacherId?.toString() ?? '')
    setAcademicYear(classItem.academicYear ?? '')
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you absolutely sure?',
      text: 'This class will be permanently removed.',
      icon: 'warning',
      width: '450px',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, remove it',
    }).then((result) => {
      if (result.isConfirmed) {
        deleteClassMutation
          .mutateAsync(id)
          .then(() => {
            Swal.fire('Deleted!', 'The record has been removed.', 'success')
          })
          .catch((mutationError) => {
            console.error('Error deleting class:', mutationError)
            Swal.fire('Unable to delete', 'The class record could not be removed. Please try again.', 'error')
          })
      }
    })
  }

  return (
    <div className="main-wrapper">
      <header className="top-banner">
        <div className="banner-title-area">
          <h1>Classes Directory</h1>
          <p>Manage academic classes, sections, capacity, and homeroom assignment.</p>
        </div>

        <div className="banner-right">
          <button className="btn-primary" onClick={() => { resetForm(); setIsModalOpen(true) }}>
            + Add Class
          </button>
        </div>
      </header>

      <main className="main-content">
        {isModalOpen ? (
          <div className="modal-overlay">
            <div className="modal-content card">
              <div className="modal-header">
                <h3>{editId ? 'Edit Class Details' : 'Add New Class'}</h3>
                <button className="close-btn" onClick={resetForm}>&times;</button>
              </div>

              <form onSubmit={handleSave} className="form-group">
                <div className="form-column">
                  <label>Class Name</label>
                  <input
                    placeholder="e.g. Grade 7"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

                  <label>Section</label>
                  <input
                    placeholder="e.g. Blue"
                    required
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                  />

                  <label>Capacity</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 30"
                    required
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                  />

                  <label>Academic Year</label>
                  <input
                    placeholder="e.g. 2026/2027"
                    required
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                  />

                  <label>Class Teacher ID</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Optional teacher reference"
                    value={classTeacherId}
                    onChange={(e) => setClassTeacherId(e.target.value)}
                  />
                </div>

                <div className="modal-actions" style={{ marginTop: '20px' }}>
                  <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                    {editId ? 'Update Class' : 'Save Class'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : null}

        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <h3 style={{ padding: '24px 24px 16px 24px', margin: 0 }}>Classes ({classes.length})</h3>
          {isBusy && classes.length === 0 ? (
            <LoadingState message="Loading classes from the database..." />
          ) : loadError ? (
            <p style={{ padding: '0 24px 24px', color: '#b91c1c' }}>{loadError}</p>
          ) : classes.length === 0 ? (
            <p style={{ padding: '0 24px 24px' }}>No classes have been created yet.</p>
          ) : (
            <div className="modern-table-wrapper" style={{ border: 'none', borderRadius: '0', borderTop: '1px solid var(--card-border)' }}>
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Class Name</th>
                    <th>Section</th>
                    <th>Capacity</th>
                    <th>Teacher Ref</th>
                    <th>Academic Year</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {classes.map((classItem) => (
                    <tr key={classItem.id}>
                      <td style={{ color: 'var(--text-muted)' }}>#{classItem.id?.toString().padStart(4, '0') || '0000'}</td>
                      <td style={{ fontWeight: 500 }}>{classItem.name}</td>
                      <td><span className="badge">{classItem.section}</span></td>
                      <td>{classItem.capacity}</td>
                      <td>
                        {classItem.classTeacherId ? (
                          <span className="badge">#{classItem.classTeacherId.toString().padStart(4, '0')}</span>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>Unassigned</span>
                        )}
                      </td>
                      <td>{classItem.academicYear}</td>
                      <td>
                        <ActionDropdown 
                          actions={[
                            { 
                              label: 'Edit Class', 
                              icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>,
                              onClick: () => handleEdit(classItem) 
                            },
                            { 
                              label: 'Delete', 
                              icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>,
                              className: 'delete',
                              onClick: () => handleDelete(classItem.id) 
                            }
                          ]}
                        />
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
  )
}

export default ClassesDirectory

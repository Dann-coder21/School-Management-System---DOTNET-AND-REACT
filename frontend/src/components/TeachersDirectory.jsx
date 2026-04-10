import { useState } from 'react'
import Swal from 'sweetalert2'
import { useDeleteTeacherMutation, useSaveTeacherMutation, useTeachersQuery } from '../hooks/useSchoolData'
import EntityModal from './EntityModal'
import LoadingState from './LoadingState'
import ActionDropdown from './ActionDropdown'

function TeachersDirectory() {
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [editId, setEditId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isActive, setIsActive] = useState(true)

  const { data: teachers = [], isLoading, error } = useTeachersQuery()
  const saveTeacherMutation = useSaveTeacherMutation()
  const deleteTeacherMutation = useDeleteTeacherMutation()
  const isBusy = isLoading || saveTeacherMutation.isPending || deleteTeacherMutation.isPending
  const loadError = error?.message || ''

  const resetForm = () => {
    setName('')
    setSubject('')
    setEditId(null)
    setIsActive(true)
    setIsModalOpen(false)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    const teacherData = {
      name,
      subject,
      isActive,
      dateOfBirth: new Date().toISOString(),
    }

    try {
      await saveTeacherMutation.mutateAsync({ id: editId, payload: teacherData })
      resetForm()
      Swal.fire({
        title: 'Success!',
        text: editId ? 'Teacher record updated.' : 'New teacher added.',
        icon: 'success',
        width: '300px',
        timer: 2000,
        showConfirmButton: false,
      })
    } catch (mutationError) {
      console.error('Error saving teacher:', mutationError)
      Swal.fire('Unable to save', 'The teacher record could not be saved. Please try again.', 'error')
    }
  }

  const handleEdit = (teacher) => {
    setEditId(teacher.id)
    setName(teacher.name)
    setSubject(teacher.subject)
    setIsActive(teacher.isActive ?? true)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you absolutely sure?',
      text: 'This teacher will be permanently removed.',
      icon: 'warning',
      width: '450px',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, remove them',
    }).then((result) => {
      if (result.isConfirmed) {
        deleteTeacherMutation
          .mutateAsync(id)
          .then(() => {
            Swal.fire('Deleted!', 'The record has been removed.', 'success')
          })
          .catch((mutationError) => {
            console.error('Error deleting teacher:', mutationError)
            Swal.fire('Unable to delete', 'The teacher record could not be removed. Please try again.', 'error')
          })
      }
    })
  }

  return (
    <div className="main-wrapper">
      <header className="top-banner">
        <div className="banner-title-area">
          <h1>Teachers Directory</h1>
          <p>Manage and view all faculty members and staff.</p>
        </div>

        <div className="banner-right">
          <button className="btn-primary" onClick={() => { resetForm(); setIsModalOpen(true) }}>
            + Add Teacher
          </button>
        </div>
      </header>

      <main className="main-content">
        <EntityModal
          isOpen={isModalOpen}
          onClose={resetForm}
          onSave={handleSave}
          title={editId ? 'Edit Teacher Details' : 'Add New Teacher'}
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
          {isBusy && teachers.length === 0 ? (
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
                        <ActionDropdown 
                          actions={[
                            { 
                              label: 'Edit Teacher', 
                              icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>,
                              onClick: () => handleEdit(teacher) 
                            },
                            { 
                              label: 'Delete', 
                              icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>,
                              className: 'delete',
                              onClick: () => handleDelete(teacher.id) 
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

export default TeachersDirectory

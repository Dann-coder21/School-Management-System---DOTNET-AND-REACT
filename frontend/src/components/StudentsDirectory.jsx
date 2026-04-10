import { useState } from 'react'
import Swal from 'sweetalert2'
import { useDeleteStudentMutation, useSaveStudentMutation, useStudentsQuery, useClassesQuery } from '../hooks/useSchoolData'
import EntityModal from './EntityModal'
import LoadingState from './LoadingState'
import ActionDropdown from './ActionDropdown'

function StudentsDirectory() {
  // Fetch available classes
  const { data: classes = [] } = useClassesQuery()

  // Detailed State for New Student Model
  const [admissionNumber, setAdmissionNumber] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [gender, setGender] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [classId, setClassId] = useState('')
  const [admissionDate, setAdmissionDate] = useState(new Date().toISOString().split('T')[0])
  const [parentName, setParentName] = useState('')
  const [parentPhone, setParentPhone] = useState('')
  const [address, setAddress] = useState('')
  const [previousSchool, setPreviousSchool] = useState('')
  const [isActive, setIsActive] = useState(true)

  const [editId, setEditId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null) // For Detail View
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  const { data: students = [], isLoading, error } = useStudentsQuery()
  const saveStudentMutation = useSaveStudentMutation()
  const deleteStudentMutation = useDeleteStudentMutation()
  const isBusy = isLoading || saveStudentMutation.isPending || deleteStudentMutation.isPending
  const loadError = error?.message || ''

  const resetForm = () => {
    setAdmissionNumber('')
    setFirstName('')
    setLastName('')
    setGender('')
    setDateOfBirth('')
    setClassId('')
    setAdmissionDate(new Date().toISOString().split('T')[0])
    setParentName('')
    setParentPhone('')
    setAddress('')
    setPreviousSchool('')
    setIsActive(true)
    setEditId(null)
    setIsModalOpen(false)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    
    // Formatting date to ISO string for backend
    const formatDate = (dateStr) => {
      if (!dateStr) return null;
      try {
        return new Date(dateStr).toISOString();
      } catch {
        return null;
      }
    };

    const studentData = {
      admissionNumber,
      firstName,
      lastName,
      gender,
      dateOfBirth: formatDate(dateOfBirth),
      classId: classId ? parseInt(classId) : null,
      admissionDate: formatDate(admissionDate),
      parentName,
      parentPhone,
      address,
      previousSchool,
      isActive
    }

    try {
      await saveStudentMutation.mutateAsync({ id: editId, payload: studentData })
      resetForm()
      Swal.fire({
        title: 'Success!',
        text: editId ? 'Student record updated.' : 'New student added.',
        icon: 'success',
        width: '300px',
        timer: 2000,
        showConfirmButton: false,
      })
    } catch (mutationError) {
      console.error('Error saving student:', mutationError)
      Swal.fire('Unable to save', 'The student record could not be saved. Please try again.', 'error')
    }
  }

  const handleEdit = (student) => {
    setEditId(student.id)
    setAdmissionNumber(student.admissionNumber || '')
    setFirstName(student.firstName || '')
    setLastName(student.lastName || '')
    setGender(student.gender || '')
    setDateOfBirth(student.dateOfBirth ? student.dateOfBirth.split('T')[0] : '')
    setClassId(student.classId || '')
    setAdmissionDate(student.admissionDate ? student.admissionDate.split('T')[0] : '')
    setParentName(student.parentName || '')
    setParentPhone(student.parentPhone || '')
    setAddress(student.address || '')
    setPreviousSchool(student.previousSchool || '')
    setIsActive(student.isActive ?? true)
    setIsModalOpen(true)
  }

  const handleViewDetails = (student) => {
    setSelectedStudent(student)
    setIsDetailModalOpen(true)
  }

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you absolutely sure?',
      text: 'This student will be permanently removed.',
      icon: 'warning',
      width: '450px',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, remove them',
    }).then((result) => {
      if (result.isConfirmed) {
        deleteStudentMutation
          .mutateAsync(id)
          .then(() => {
            Swal.fire('Deleted!', 'The record has been removed.', 'success')
          })
          .catch((mutationError) => {
            console.error('Error deleting student:', mutationError)
            Swal.fire('Unable to delete', 'The student record could not be removed. Please try again.', 'error')
          })
      }
    })
  }

  return (
    <div className="main-wrapper">
      <header className="top-banner">
        <div className="banner-title-area">
          <h1>Students Directory</h1>
          <p>Comprehensive management of enrolled student records.</p>
        </div>

        <div className="banner-right">
          <button className="btn-primary" onClick={() => { resetForm(); setIsModalOpen(true) }}>
            + Register Student
          </button>
        </div>
      </header>

      <main className="main-content">
        {/* Registration/Edit Modal */}
        <EntityModal
          isOpen={isModalOpen}
          onClose={resetForm}
          onSave={handleSave}
          title={editId ? 'Edit Student Details' : 'New Student Registration'}
          isEdit={!!editId}
          isStudent={true}
          classes={classes}
          studentData={{
            admissionNumber, setAdmissionNumber,
            firstName, setFirstName,
            lastName, setLastName,
            gender, setGender,
            dateOfBirth, setDateOfBirth,
            classId, setClassId,
            admissionDate, setAdmissionDate,
            parentName, setParentName,
            parentPhone, setParentPhone,
            address, setAddress,
            previousSchool, setPreviousSchool,
            isActive, setIsActive
          }}
        />

        {/* Detail View Modal */}
        {isDetailModalOpen && selectedStudent && (
          <div className="modal-overlay">
            <div className="modal-content card" style={{ maxWidth: '800px' }}>
              <div className="modal-header">
                <h3>Student Profile: {selectedStudent.firstName} {selectedStudent.lastName}</h3>
                <button className="close-btn" onClick={() => setIsDetailModalOpen(false)}>&times;</button>
              </div>
              <div className="profile-grid">
                <div className="profile-section">
                  <h4>Academic Information</h4>
                  <p><strong>Admission #:</strong> {selectedStudent.admissionNumber}</p>
                  <p><strong>Grade/Class:</strong> {classes.find(c => c.id === selectedStudent.classId)?.name || 'Not Assigned'}</p>
                  <p><strong>Admission Date:</strong> {new Date(selectedStudent.admissionDate).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> {selectedStudent.isActive ? 'Active' : 'Inactive'}</p>
                  <p><strong>Previous School:</strong> {selectedStudent.previousSchool || 'N/A'}</p>
                </div>
                <div className="profile-section">
                  <h4>Personal Details</h4>
                  <p><strong>Full Name:</strong> {selectedStudent.firstName} {selectedStudent.lastName}</p>
                  <p><strong>Gender:</strong> {selectedStudent.gender}</p>
                  <p><strong>DOB:</strong> {new Date(selectedStudent.dateOfBirth).toLocaleDateString()}</p>
                  <p><strong>Address:</strong> {selectedStudent.address}</p>
                </div>
                <div className="profile-section">
                  <h4>Parental Information</h4>
                  <p><strong>Parent Name:</strong> {selectedStudent.parentName}</p>
                  <p><strong>Contact Phone:</strong> {selectedStudent.parentPhone}</p>
                </div>
              </div>
              <div className="modal-actions" style={{ marginTop: '20px' }}>
                <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={() => setIsDetailModalOpen(false)}>
                  Close Profile
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <h3 style={{ padding: '24px 24px 16px 24px', margin: 0 }}>Enrollment Roster ({students.length})</h3>
          {isBusy && students.length === 0 ? (
            <LoadingState message="Connecting to database..." />
          ) : loadError ? (
            <p style={{ padding: '0 24px 24px', color: '#b91c1c' }}>{loadError}</p>
          ) : students.length === 0 ? (
            <p style={{ padding: '0 24px 24px' }}>No student records found.</p>
          ) : (
            <div className="modern-table-wrapper" style={{ border: 'none', borderRadius: '0', borderTop: '1px solid var(--card-border)' }}>
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>Adm. No</th>
                    <th>Full Name</th>
                    <th>Grade/Class</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{student.admissionNumber}</td>
                      <td style={{ fontWeight: 500 }}>{student.firstName} {student.lastName}</td>
                      <td>
                        <span className="badge" style={{ backgroundColor: '#e0f2fe', color: '#0369a1' }}>
                          {classes.find(c => c.id === student.classId)?.name || 'Unassigned'}
                        </span>
                      </td>
                      <td>
                        {student.isActive ? (
                          <span className="badge" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>Currently Enrolled</span>
                        ) : (
                          <span className="badge" style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>Not Active</span>
                        )}
                      </td>
                      <td>
                        <ActionDropdown 
                          actions={[
                            { 
                              label: 'View Profile', 
                              icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>,
                              onClick: () => handleViewDetails(student) 
                            },
                            { 
                              label: 'Edit Record', 
                              icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>,
                              onClick: () => handleEdit(student) 
                            },
                            { 
                              label: 'Remove Student', 
                              icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>,
                              className: 'delete',
                              onClick: () => handleDelete(student.id) 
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

export default StudentsDirectory

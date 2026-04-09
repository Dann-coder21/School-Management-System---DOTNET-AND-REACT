import React from 'react';

function EntityModal({ 
  isOpen, 
  onClose, 
  onSave, 
  title, 
  name, 
  setName, 
  secondFieldLabel, 
  secondFieldValue, 
  setSecondFieldValue, 
  isActive, 
  setIsActive, 
  isEdit,
  isStudent = false,
  classes = [],
  studentData = {}
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content card" style={{ maxWidth: isStudent ? '800px' : '500px' }}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={onSave} className="form-group">
          <div className="modal-body-scroll" style={{ maxHeight: '65vh', overflowY: 'auto', paddingRight: '10px', marginBottom: '10px' }}>
            {!isStudent ? (
              // Simple Form for Teachers
              <div className="form-column">
                <label>Full Name</label>
                <input 
                  placeholder="e.g. John Doe" required
                  value={name} onChange={e => setName(e.target.value)} 
                />
                
                <label>{secondFieldLabel}</label>
                <input 
                  placeholder={`e.g. ${secondFieldLabel === 'Grade Level' ? '10th Grade' : 'Mathematics'}`} 
                  required
                  value={secondFieldValue} onChange={e => setSecondFieldValue(e.target.value)} 
                />

                <div className="status-toggle" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                  <input 
                    type="checkbox" 
                    id="isActive"
                    checked={isActive} 
                    onChange={e => setIsActive(e.target.checked)} 
                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                  />
                  <label htmlFor="isActive" style={{ cursor: 'pointer', fontWeight: '500' }}>
                    Currently Active
                  </label>
                </div>
              </div>
            ) : (
              // Columned Form for Students
              <div className="student-form-grid">
                <div className="form-section-title">Academic & Personal Info</div>
                <div className="form-row">
                  <div className="form-item">
                    <label>Admission Number</label>
                    <input placeholder="e.g. ADM-001" required value={studentData.admissionNumber} onChange={e => studentData.setAdmissionNumber(e.target.value)} />
                  </div>
                  <div className="form-item">
                    <label>Grade / Class</label>
                    <select value={studentData.classId} onChange={e => studentData.setClassId(e.target.value)} required>
                      <option value="">Select Grade</option>
                      {classes && classes.map(cls => (
                        <option key={cls.id} value={cls.id}>{cls.name} ({cls.section})</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-item">
                    <label>First Name</label>
                    <input placeholder="John" required value={studentData.firstName} onChange={e => studentData.setFirstName(e.target.value)} />
                  </div>
                  <div className="form-item">
                    <label>Last Name</label>
                    <input placeholder="Doe" required value={studentData.lastName} onChange={e => studentData.setLastName(e.target.value)} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-item">
                    <label>Gender</label>
                    <select value={studentData.gender} onChange={e => studentData.setGender(e.target.value)} required>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-item">
                    <label>Date of Birth</label>
                    <input type="date" required value={studentData.dateOfBirth} onChange={e => studentData.setDateOfBirth(e.target.value)} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-item">
                    <label>Admission Date</label>
                    <input type="date" required value={studentData.admissionDate} onChange={e => studentData.setAdmissionDate(e.target.value)} />
                  </div>
                </div>

                <div className="form-section-title">Parental & Contact Info</div>
                <div className="form-row">
                  <div className="form-item">
                    <label>Parent Name</label>
                    <input placeholder="e.g. Jane Doe" required value={studentData.parentName} onChange={e => studentData.setParentName(e.target.value)} />
                  </div>
                  <div className="form-item">
                    <label>Parent Phone</label>
                    <input placeholder="e.g. 0700..." required value={studentData.parentPhone} onChange={e => studentData.setParentPhone(e.target.value)} />
                  </div>
                </div>

                <div className="form-item full-width">
                  <label>Residential Address</label>
                  <input placeholder="123 Street, City" required value={studentData.address} onChange={e => studentData.setAddress(e.target.value)} />
                </div>

                <div className="form-item full-width">
                  <label>Previous School (Optional)</label>
                  <input placeholder="e.g. St. Peters Primary" value={studentData.previousSchool} onChange={e => studentData.setPreviousSchool(e.target.value)} />
                </div>

                <div className="status-toggle" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                  <input 
                    type="checkbox" 
                    id="isActive"
                    checked={studentData.isActive} 
                    onChange={e => studentData.setIsActive(e.target.checked)} 
                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                  />
                  <label htmlFor="isActive" style={{ cursor: 'pointer', fontWeight: '500' }}>
                    Student is currently active/enrolled
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="modal-actions" style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button type="button" className="btn-secondary" onClick={onClose} style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {isEdit ? "Update Record" : "Register Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EntityModal;

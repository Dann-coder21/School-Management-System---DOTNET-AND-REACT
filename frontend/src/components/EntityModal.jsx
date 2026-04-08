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
  isEdit 
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content card">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={onSave} className="form-group">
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

          <div className="modal-actions" style={{ marginTop: '20px' }}>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              {isEdit ? "Update Record" : "Save Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EntityModal;

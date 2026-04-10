import { useState, useRef, useEffect } from 'react'

/**
 * ActionDropdown component provides a premium "more" icon button
 * that reveals a dropdown menu with custom actions.
 */
function ActionDropdown({ actions }) {
  const [isOpen, setIsOpen] = useState(false)
  const [openUpward, setOpenUpward] = useState(false)
  const dropdownRef = useRef(null)

  // Toggle dropdown
  const toggleDropdown = (e) => {
    e.stopPropagation()
    
    if (!isOpen && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect()
      const spaceBelow = window.innerHeight - rect.bottom
      // If less than 220px below, open upward to ensure it's visible
      setOpenUpward(spaceBelow < 220)
    }
    
    setIsOpen(!isOpen)
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  return (
    <div className={`action-dropdown-container ${openUpward ? 'is-upward' : ''}`} ref={dropdownRef}>
      <button 
        className={`action-trigger-btn ${isOpen ? 'active' : ''}`} 
        onClick={toggleDropdown}
        title="Actions"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="none"
          className="dots-icon"
        >
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="12" cy="19" r="2.5" />
        </svg>
      </button>

      {isOpen && (
        <div className="action-dropdown-menu">
          {actions.map((action, index) => (
            <button
              key={index}
              className={`dropdown-item ${action.className || ''}`}
              onClick={(e) => {
                e.stopPropagation()
                setIsOpen(false)
                action.onClick()
              }}
            >
              <span className="dropdown-item-icon">{action.icon}</span>
              <span className="dropdown-item-label">{action.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ActionDropdown

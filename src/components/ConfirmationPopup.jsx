import React from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import './ConfirmationPopup.css'; // Import CSS for styling

const ConfirmationPopup = ({ isOpen, onClose, message }) => {
  const navigate = useNavigate();

  if (!isOpen) {
    return null;
  }

  const handleOkClick = () => {
    try {
      navigate('/home');
      onClose();
    } catch (error) {
      console.error("Navigation failed:", error);
      // Optionally, display an error message to the user.
    }
  };

  const handleCancelClick = () => {
    try {
      navigate('/image-component');
      onClose();
    } catch (error) {
      console.error("Navigation failed:", error);
      // Optionally, display an error message to the user.
    }
  };

  return (
    <div className="confirmation-popup-overlay">
      <div className="confirmation-popup">
        <div className="confirmation-popup-content">
          <p>{message}</p>
          <div className="confirmation-popup-buttons">
            <button className="confirmation-popup-button ok-button" onClick={handleOkClick}>
              Ok
            </button>
            <button className="confirmation-popup-button cancel-button" onClick={handleCancelClick}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

ConfirmationPopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  message: PropTypes.string.isRequired,
};

export default ConfirmationPopup;
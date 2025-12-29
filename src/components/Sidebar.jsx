import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ConfirmationPopup from './ConfirmationPopup'; // Assuming ConfirmationPopup.jsx is in the same directory or adjust path accordingly

const Sidebar = () => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const navigate = useNavigate();

  const handleButton4Click = () => {
    setShowConfirmation(true);
  };

  const handleConfirmation = (confirmed) => {
    setShowConfirmation(false);
    if (confirmed) {
      navigate('/'); // Navigate to Home page
    } else {
      navigate('/image'); // Navigate to Image component (assuming route is /image)
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '200px', padding: '20px', backgroundColor: '#f0f0f0' }}>
      <button style={{ marginBottom: '10px', padding: '10px', cursor: 'pointer' }}>Button 1</button>
      <button style={{ marginBottom: '10px', padding: '10px', cursor: 'pointer' }}>Button 2</button>
      <button style={{ marginBottom: '10px', padding: '10px', cursor: 'pointer' }}>Button 3</button>
      <button
        style={{ marginBottom: '10px', padding: '10px', cursor: 'pointer' }}
        onClick={handleButton4Click}
      >
        Button 4
      </button>
      <button style={{ marginBottom: '10px', padding: '10px', cursor: 'pointer' }}>Button 5</button>

      {showConfirmation && (
        <ConfirmationPopup
          onClose={() => setShowConfirmation(false)}
          onConfirm={handleConfirmation}
          message="Are you sure you want to proceed?"
        />
      )}
    </div>
  );
};

export default Sidebar;
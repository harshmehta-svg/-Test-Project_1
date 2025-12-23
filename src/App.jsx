import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import ImageComponent from './pages/ImageComponent';
import Sidebar from './components/Sidebar';
import ConfirmationPopup from './components/ConfirmationPopup';

const App = () => {
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [redirectToHome, setRedirectToHome] = useState(false);
  const navigate = useNavigate();

  const handleOpenConfirmation = () => {
    setIsConfirmationOpen(true);
  };

  const handleCloseConfirmation = (confirmed) => {
    setIsConfirmationOpen(false);
    if (confirmed) {
      setRedirectToHome(true);
      navigate('/home');
    } else {
      setRedirectToHome(false);
      navigate('/image-component');
    }
  };

  return (
    <>
      <Sidebar onButtonClick={handleOpenConfirmation} />
      {isConfirmationOpen && (
        <ConfirmationPopup
          isOpen={isConfirmationOpen}
          onClose={handleCloseConfirmation}
        />
      )}
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/image-component" element={<ImageComponent />} />
      </Routes>
    </>
  );
};

const AppWrapper = () => {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
};

export default AppWrapper;
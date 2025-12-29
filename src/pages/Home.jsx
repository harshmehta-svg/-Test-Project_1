import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  // useEffect hook to simulate fetching data or performing initial setup.
  React.useEffect(() => {
    // Simulate loading data or performing an action when the component mounts.
    const fetchData = async () => {
      try {
        // Simulate an asynchronous operation.
        await new Promise(resolve => setTimeout(resolve, 500));
        // Optionally, update the component's state after fetching data.
        // For example: setData(fetchedData);
      } catch (error) {
        console.error("Error during initial setup:", error);
        // Handle errors appropriately, e.g., display an error message to the user.
      }
    };

    fetchData();
  }, []);

  const handleGoBack = () => {
    navigate(-1); // Navigate back to the previous page in history.
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      backgroundColor: '#f0f0f0',
      fontFamily: 'Arial, sans-serif',
    }}>
      <h1 style={{
        fontSize: '3em',
        color: '#333',
        marginBottom: '20px',
      }}>Home</h1>
      <p style={{
        fontSize: '1.2em',
        color: '#666',
        textAlign: 'center',
        maxWidth: '600px',
        marginBottom: '30px',
      }}>
        Welcome to the Home page! This is a simple example of a React component.
      </p>
      <button
        onClick={handleGoBack}
        style={{
          padding: '10px 20px',
          fontSize: '1em',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          transition: 'background-color 0.3s ease',
        }}
        onMouseOver={(e) => { e.target.style.backgroundColor = '#367c39'; }}
        onMouseOut={(e) => { e.target.style.backgroundColor = '#4CAF50'; }}
      >
        Go Back
      </button>
    </div>
  );
};

export default Home;
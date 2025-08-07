import React from 'react';

const Explore = () => {
  const styles = {
    container: {
      padding: '50px',
      backgroundColor: '#0d0d0d',
      color: 'white',
      minHeight: '100vh',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    },
    title: {
      fontSize: '48px',
      marginBottom: '20px',
      color: '#ff2e63',
      borderBottom: '2px solid #ff2e63',
      display: 'inline-block'
    },
    text: {
      fontSize: '20px',
      lineHeight: '1.8',
      maxWidth: '800px'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Explore Cars</h1>
      <p style={styles.text}>
        Discover a range of high-performance cars including Lamborghinis, Ferraris, McLarens, and more.
        Our gallery features moving visuals and details that let you dive into the world of horsepower,
        aerodynamics, and automotive excellence.
      </p>
    </div>
  );
};

export default Explore;

import React from 'react';

const About = () => {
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
      <h1 style={styles.title}>About Us</h1>
      <p style={styles.text}>
        We are passionate car enthusiasts dedicated to bringing the finest driving experience to you.
        Our team curates some of the most iconic and exotic cars for you to explore and enjoy. Whether you're into speed,
        luxury, or raw power — we have something for every kind of motorhead.
      </p>
    </div>
  );
};

export default About;

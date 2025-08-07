import React from 'react';

const Contact = () => {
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
      <h1 style={styles.title}>Contact Us</h1>
      <p style={styles.text}>
        Have a question about your favorite car or want to schedule a test ride?
        <br />
        Email us at: <strong>drive@supercars.com</strong>
        <br />
        Phone: <strong>+92 300 1234567</strong>
      </p>
    </div>
  );
};

export default Contact;

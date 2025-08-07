import React, { useState, useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Background from './components/Background/Background';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Explore from './components/Explore';
import About from './components/About';
import Contact from './components/Contact'; 



const App = () => {
  let heroData = [
    { text1: "Dive into", text2: "what you love" },
    { text1: "Indulge", text2: "your passions" },
    { text1: "Give in to", text2: "your passions" },
  ];

  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount(prev => (prev + 1) % heroData.length); 
    }, 3000);

    return () => clearInterval(interval); 
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div>
          <Background playStatus={playStatus} heroCount={heroCount} />
          <Navbar />
          <Hero
            setPlayStatus={setPlayStatus}
            heroData={heroData[heroCount]}
            playStatus={playStatus}
            setHeroCount={setHeroCount}
            heroCount={heroCount}
          />
        </div>
      )
    },
    {
      path: "/explore",
      element:
      <div>
          <Navbar />
          <Explore/>
      </div>
    },
    {
      path: "/about",
      element: 
      <div>
         <Navbar />
          <About/>
      </div>
    },
    {
      path: "/contact",
      element: 
      <div>
          <Navbar />
          <Contact/>
      </div>
    },
    {
      path: "*",
      element: 
      <div>
          404 - Page not Found
      </div>
    },
  ]);

  return (
    <RouterProvider router={router}/>
  );
};


export default App;
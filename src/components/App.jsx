import React from 'react';
import NavigationBar from 'components/NavigationBar';
import Intro from 'components/Intro';
import CaseStudies from 'components/CaseStudies';
import About from 'components/About';
import Contact from 'components/Contact';
import '../assets/css/reset.css';
import '../assets/css/app.scss';

const App = () => (
  <>
    <NavigationBar />
    <div className="container">
      <Intro />
      <CaseStudies />
      <About />
      <Contact />
    </div>
  </>
);

export default App;

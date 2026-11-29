import React, { useReducer } from 'react';
import NavigationBar from 'components/NavigationBar';
import Intro from 'components/Intro';
import WorkSection from 'components/WorkSection';
import About from 'components/About';
import Contact from 'components/Contact';
import '../assets/css/reset.css';
import '../assets/css/app.scss';
import { popUpReducer } from 'context/reducers';
import BlurComponent from 'components/common/BlurLayer';

const App = () => {
  const [popupActive, dispatch] = useReducer(popUpReducer, false);

  return (
    <>
      <NavigationBar dispatch={dispatch} />
      <div className="container">
        <Intro />
        <WorkSection />
        <About />
        <Contact />
      </div>
      {
        popupActive && <BlurComponent />
      }
    </>
  );
};

export default App;

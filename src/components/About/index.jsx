import React from 'react';
import styled from 'styled-components';
import Summary from './Summary';
import Skills from './Skills';

const AboutContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin: 3rem 0;
`;

const About = () => (
  <AboutContainer id="about">
    <Summary />
    <Skills />
  </AboutContainer>
);

export default About;

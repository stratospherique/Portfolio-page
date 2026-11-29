import React from 'react';
import styled from 'styled-components';
import SocialLinks from 'components/common/SocialLinks';
import Typography from 'components/common/Typography';
import Cta from 'components/common/Cta';
import { useMediaQuery } from 'helpers/hooks';
import { theme } from 'helpers/constants';

const IntroContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-height: ${props => (props.isMobileView ? '500px' : 'calc(100vh - 120px)')};
  position: relative;
  padding: 5vw;

  & > div {
    max-width: 40rem;
  }
`;

const CtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 1.5rem 0;
`;

const Intro = () => {
  const isMobileView = useMediaQuery(`(max-width: ${theme.breakpoints.lg}px)`);
  return (
    <IntroContainer id="intro" isMobileView={isMobileView}>
      <div>
        <Typography text="Ahmed Mahfoudh" type="hero" size="large" />
        <Typography
          text="Senior Ruby on Rails Developer and Team Lead"
          size="medium"
          style={{
            margin: 0,
            fontWeight: 'bold',
          }}
        />
        <Typography
          text="Senior Ruby on Rails Developer and Team Lead with 5+ years of experience working remotely for European companies (France, UK, Germany). Specialized in Rails 8 / Hotwire, enterprise integrations (SSO / Active Directory, SAP, Adyen, Xero, AWS S3), PostgreSQL/Redis performance optimization, and leading a team of 6 developers."
          size="small"
          style={{
            marginTop: '1rem',
          }}
        />
        <Typography
          text="Based in Tunisia — Available for relocation to the United Kingdom & Germany"
          size="small"
          style={{
            marginTop: '.5rem',
          }}
        />
        <CtaRow>
          <Cta href="/resume/Ahmed_Mahfoudh_Resume.pdf" primary>Download Senior CV</Cta>
          <Cta href="mailto:ahmed.mahfoudh1991@gmail.com">Get in Touch</Cta>
        </CtaRow>
        <SocialLinks color="secondary" />
      </div>
    </IntroContainer>
  );
};

export default Intro;

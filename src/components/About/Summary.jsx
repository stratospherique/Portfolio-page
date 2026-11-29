import React from 'react';
import styled from 'styled-components';
import Cta from 'components/common/Cta';
import Typography from 'components/common/Typography';
import { theme } from 'helpers/constants';

const SummaryContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 5vw;

  & > a {
    margin-top: 1rem;
  }
`;

const Summary = () => (
  <SummaryContainer>
    <Typography
      text="About me"
      size="medium"
      type="title"
      color="primary"
      style={{
        backgroundColor: theme.colors.secondary,
      }}
    />
    <Typography
      text="I am a Senior Ruby on Rails Developer and Team Lead with 5+ years of experience working remotely for European companies in France, the UK and Germany. I specialize in Rails 8 / Hotwire, enterprise integrations (SSO / Active Directory, SAP, Adyen, Xero, AWS S3), PostgreSQL/Redis performance optimization, and leading a team of 6 developers."
      size="small"
      style={{
        backgroundColor: theme.colors.secondary,
      }}
    />
    <Typography
      text="Research Master's Degree in Computer Science, Software Engineering (with Honors) — ISI, University of Tunis El Manar."
      size="small"
      style={{
        backgroundColor: theme.colors.secondary,
      }}
    />
    <Cta href="/resume/Ahmed_Mahfoudh_Resume.pdf" primary>Download Senior CV</Cta>
  </SummaryContainer>
);

export default Summary;

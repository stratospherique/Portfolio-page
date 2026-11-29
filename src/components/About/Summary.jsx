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
      text="I am a Senior Web Developer and Team Lead specializing in the Ruby on Rails ecosystem and scalable web architectures. With over 5 years of experience collaborating remotely with European engineering teams, I focus on bridging complex technical requirements with pragmatic business delivery — from database indexing and background job throughput to clean API design and team mentorship."
      size="small"
      style={{
        backgroundColor: theme.colors.secondary,
      }}
    />
    <Cta href="/resume/Ahmed_Mahfoudh_Resume.pdf" primary>Download Senior CV</Cta>
  </SummaryContainer>
);

export default Summary;

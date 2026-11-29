import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { theme } from 'helpers/constants';
import TechStack from 'components/common/TechStack';
import { ApiDiagram, PerformanceDiagram, PipelineDiagram } from './Diagrams';

const Container = styled.article`
  position: relative;
  width: 95%;
  max-width: 900px;
  margin-top: 1rem;
  padding: 2rem;
  background-color: ${theme.colors.secondary};
  border-radius: 6px;

  h2 {
    margin: 0 0 .5rem;
    color: ${theme.colors.fourth};
    font-size: ${theme.typography.fontSizes.medium};
    font-weight: 700;
  }

  h3 {
    margin: 1.5rem 0 .5rem;
    color: ${theme.colors.primary};
    font-size: 1rem;
    font-weight: 700;
  }

  p {
    margin: 0;
    line-height: 1.6;
  }

  .meta {
    font-size: .85em;
    margin-bottom: 1rem;
  }
`;

const DIAGRAMS = {
  api: ApiDiagram,
  performance: PerformanceDiagram,
  pipeline: PipelineDiagram,
};

const Detail = ({ study }) => {
  const Diagram = DIAGRAMS[study.diagram];

  return (
    <Container>
      <h2 id={`case-${study.id}`}>{study.title}</h2>
      <p className="meta">{study.role} — {study.context} | {study.period}</p>
      <TechStack techList={study.tags} />
      <h3>The Challenge</h3>
      <p>{study.challenge}</p>
      <h3>Architecture</h3>
      <p>{study.solution}</p>
      <h3>Impact</h3>
      <p>{study.impact}</p>
      { Diagram && <Diagram /> }
    </Container>
  );
};

Detail.propTypes = {
  study: PropTypes.object.isRequired,
};

export default Detail;

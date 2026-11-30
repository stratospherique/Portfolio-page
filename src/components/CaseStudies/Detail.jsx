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

  .subtitle {
    margin: 0 0 1rem;
    font-size: .95em;
    line-height: 1.5;
  }

  .meta {
    font-size: .85em;
    margin-bottom: 1rem;
  }

  ul {
    margin: 0;
    padding-left: 1.25rem;
  }

  li {
    margin-bottom: .4rem;
    line-height: 1.6;
  }

  strong {
    color: ${theme.colors.fourth};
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
      <p className="subtitle">{study.summary}</p>
      <p className="meta">{study.role} — {study.context} | {study.period}</p>
      <TechStack techList={study.tags} />
      <h3>Key Highlights</h3>
      <ul>
        {
          study.highlights.map(({ label, text }) => (
            <li key={label}><strong>{label}:</strong> {text}</li>
          ))
        }
      </ul>
      <h3>The Context &amp; Problem</h3>
      <p>{study.challenge}</p>
      <h3>Technical Implementation</h3>
      <p>{study.solution}</p>
      { Diagram && <Diagram /> }
    </Container>
  );
};

Detail.propTypes = {
  study: PropTypes.object.isRequired,
};

export default Detail;

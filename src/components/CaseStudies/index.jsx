import React, { useState } from 'react';
import styled from 'styled-components';
import { CASE_STUDIES } from 'helpers/caseStudies';
import { theme } from 'helpers/constants';
import Typography from 'components/common/Typography';
import TechStack from 'components/common/TechStack';
import Button from 'components/common/Button';
import PopUpDialog from 'components/common/PopUpDialog';
import Detail from './Detail';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  width: 100%;
  max-width: ${theme.breakpoints.xl}px;
  margin: 0 auto;
`;

const Card = styled.article`
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background-color: ${theme.colors.secondary};
  box-shadow: 0 0 4px 4px ${theme.colors.fourth} inset;
  border-radius: 6px;

  h3 {
    margin: 0 0 .5rem;
    color: ${theme.colors.fourth};
    font-size: 1.05rem;
    font-weight: 700;
  }

  .meta {
    margin: 0 0 .75rem;
    font-size: .8em;
    color: ${theme.colors.fourth};
  }

  .summary {
    flex-grow: 1;
    margin-bottom: 1rem;
  }
`;

const CaseStudies = () => {
  const [active, setActive] = useState(null);

  return (
    <section id="work-section">
      <Typography
        text="Selected Engineering Case Studies"
        size="large"
        type="title"
        color="tertiary"
        style={{
          textAlign: 'center',
        }}
      />
      <Grid>
        {
          CASE_STUDIES.map(study => (
            <Card key={study.id}>
              <h3>{study.title}</h3>
              <p className="meta">{study.role} — {study.context} | {study.period}</p>
              <TechStack techList={study.tags} />
              <div className="summary">
                <Typography
                  text={study.summary}
                  size="small"
                  style={{
                    margin: 0,
                  }}
                />
              </div>
              <Button
                text="View Architecture & Breakdown"
                size="small"
                padding={1}
                bgColor="primary"
                color="secondary"
                action={() => setActive(study)}
              />
            </Card>
          ))
        }
      </Grid>
      {
        active && (
          <PopUpDialog onClose={() => setActive(null)} labelledBy={`case-${active.id}`}>
            <Detail study={active} />
          </PopUpDialog>
        )
      }
    </section>
  );
};

export default CaseStudies;

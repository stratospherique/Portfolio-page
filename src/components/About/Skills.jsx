import React from 'react';
import styled from 'styled-components';
import { SKILLS, theme } from 'helpers/constants';

const SkillsContainer = styled.div`
  padding: 2rem;
  background-color: ${theme.colors.secondary};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
`;

const Group = styled.section`
  padding: 1rem;
  border: 1px solid ${theme.colors.fourth};
  border-radius: 6px;

  h3 {
    margin: 0 0 .5rem;
    font-size: 1rem;
    font-weight: 700;
    color: ${theme.colors.primary};
  }

  ul {
    margin: 0;
    padding-left: 1.1rem;
  }

  li {
    font-size: .9em;
    line-height: 1.6;
  }
`;

const Skills = () => (
  <SkillsContainer>
    <Grid>
      {
        SKILLS.map(({ group, items }) => (
          <Group key={group}>
            <h3>{group}</h3>
            <ul>
              {
                items.map(item => <li key={item}>{item}</li>)
              }
            </ul>
          </Group>
        ))
      }
    </Grid>
  </SkillsContainer>
);

export default Skills;

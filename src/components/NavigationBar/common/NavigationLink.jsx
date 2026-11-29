import React, { memo } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { theme } from '../../../helpers/constants';

const StyledTab = styled.a`
  padding: .8em;
  color: ${({ $isScrolled }) => ($isScrolled ? theme.colors.secondary : theme.colors.fourth)};
  font-weight: 400;
  font-size: ${({ $arrowEnabled }) => ($arrowEnabled ? '1em' : '.8em')};
  margin-bottom: ${({ $arrowEnabled }) => ($arrowEnabled ? '2em' : 0)};
  transition: color .5s ease;
  &:hover,
  &:active {
    color: ${theme.colors.primary};
    font-weight: 500;
  }
  display: flex;
  align-items: center;
  justify-content: ${({ $arrowEnabled }) => ($arrowEnabled ? 'space-between' : 'flex-start')};
  cursor: pointer;
  ${
  ({ $arrowEnabled }) => ($arrowEnabled
    ? `
      &::after {
        content: '>';
        display: inline;
      }
    `
    : null)
}
`;

const NavigationLink = ({ IdPath, text, handleClick, arrowEnabled, isScrolled }) => (
  <StyledTab
    href={`#${IdPath}`}
    onClick={handleClick}
    $arrowEnabled={arrowEnabled}
    $isScrolled={isScrolled}
  >
    {text}
  </StyledTab>
);

NavigationLink.propTypes = {
  IdPath: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  handleClick: PropTypes.func,
  arrowEnabled: PropTypes.bool,
  isScrolled: PropTypes.bool,
};

NavigationLink.defaultProps = {
  handleClick: undefined,
  arrowEnabled: false,
  isScrolled: false,
};

export default memo(NavigationLink);

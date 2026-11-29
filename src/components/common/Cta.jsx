import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { theme } from 'helpers/constants';

const StyledLink = styled.a`
  display: inline-block;
  padding: ${theme.spacing(2)};
  border-radius: 4px;
  font-size: ${theme.typography.fontSizes.small};
  text-decoration: none;
  background-color: ${({ $primary }) => ($primary ? theme.colors.primary : 'transparent')};
  color: ${({ $primary }) => ($primary ? theme.colors.secondary : theme.colors.fourth)};
  outline: 1px solid ${theme.colors.primary};
  transition: background-color .3s ease, color .3s ease;

  &:hover {
    background-color: ${({ $primary }) => ($primary ? theme.colors.fourth : theme.colors.primary)};
    color: ${theme.colors.secondary};
  }
`;

const Cta = ({ href, children, primary }) => (
  <StyledLink href={href} $primary={primary}>{children}</StyledLink>
);

Cta.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  primary: PropTypes.bool,
};

Cta.defaultProps = {
  primary: false,
};

export default Cta;

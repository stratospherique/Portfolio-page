import React from 'react';
import styled from 'styled-components';
import { theme } from 'helpers/constants';

const StyledButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: auto;
  flex-wrap: nowrap;
  z-index: inherit;
  border: none;
  background-color: ${({ $bgColor }) => ($bgColor && theme.colors[$bgColor]) || 'transparent'};
  outline: 1px solid ${({ $bgColor }) => ($bgColor && theme.colors[$bgColor]) || 'transparent'};
  color: ${({ $color }) => ($color && theme.colors[$color]) || 'gray'};
  cursor: pointer;
  border-radius: 4px;
  transition: background-color .5s ease;

  & > span {
    font-size: ${({ $size }) => theme.typography.fontSizes[$size] || '8px'};
  }

  &:hover {
    color: ${({ $bgColor }) => ($bgColor && theme.colors[$bgColor]) || 'transparent'};
    background-color: ${({ $color }) => ($color && theme.colors[$color]) || 'gray'};
    & svg {
      color: ${({ $bgColor }) => ($bgColor && theme.colors[$bgColor]) || 'white'};
    }
  }
`;

const Button = ({ text, type, size, Icon, action, style, padding, margin, color, bgColor }) => (
  <StyledButton
    $bgColor={bgColor}
    $color={color}
    $size={size}
    onClick={action}
    type={type}
    style={{
      ...style,
      padding: padding ? theme.spacing(padding) : 0,
      margin: margin ? theme.spacing(margin) : 0,
    }}
  >
    {text && <span>{text}</span>}
    {Icon ? <Icon size={theme.icons.size[size]} /> : null}
  </StyledButton>
);

export default Button;

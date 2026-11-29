import React from 'react';
import styled from 'styled-components';
import { theme } from 'helpers/constants';

const textStyles = ({ $size, $color }) => `
  ${$size && `font-size: ${theme.typography.fontSizes[$size]};`}
  ${$size && `margin: ${theme.typography.spacings[$size]} 0;`}
  ${$color && theme.colors[$color] && `color: ${theme.colors[$color]};`}
`;

const Hero = styled.h1`${textStyles}`;
const Title = styled.h2`${textStyles}`;
const Paragraph = styled.p`${textStyles}`;

const Component = {
  hero: Hero,
  title: Title,
};

const Typography = ({ type, text, size, color, style = {} }) => {
  const C = Component[type] || Paragraph;

  return (
    <C $size={size} $color={color} style={{ ...style }}>{text}</C>
  );
};

export default Typography;

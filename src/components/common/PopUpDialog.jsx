import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { theme } from 'helpers/constants';

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 1;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: ${theme.colors.fourth};
  font-size: 1.8rem;
  line-height: 1;
  cursor: pointer;

  &:hover {
    color: ${theme.colors.primary};
  }
`;

const PopupContainer = styled.div`
  position: fixed;
  z-index: 1500;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  height: 100vh;
  padding-top: 5vh;
  padding-bottom: 5vh;
  width: 100%;
  min-width: 270px;
  top: 0;
  left: 0;
  background-color: rgba(100,90,10,.6);
  overflow-y: scroll;
`;

const PopUpDialog = ({ onClose, children, style, labelledBy, ariaLabel }) => {
  const containerRef = useRef(null);
  const previousFocus = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const handleClose = e => {
    if (e.target.id === 'popup') {
      onCloseRef.current();
    }
  };

  useEffect(() => {
    const rootElement = document.body;
    const handleKeyPress = e => {
      if (e.key === 'Escape') onCloseRef.current();
    };

    previousFocus.current = document.activeElement;
    window.addEventListener('keydown', handleKeyPress);
    rootElement.classList.add('stop-scrolling');
    if (containerRef.current) containerRef.current.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      rootElement.classList.remove('stop-scrolling');
      if (previousFocus.current) previousFocus.current.focus();
    };
  }, []);

  return (
    <PopupContainer
      onPointerDown={handleClose}
      id="popup"
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      aria-label={ariaLabel}
      tabIndex={-1}
      style={{
        ...style,
      }}
    >
      { children }
      <CloseButton type="button" onClick={() => onCloseRef.current()} aria-label="Close">
        ×
      </CloseButton>
    </PopupContainer>
  );
};

PopUpDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  style: PropTypes.object,
  children: PropTypes.node.isRequired,
  labelledBy: PropTypes.string,
  ariaLabel: PropTypes.string,
};

PopUpDialog.defaultProps = {
  style: {},
  labelledBy: undefined,
  ariaLabel: undefined,
};

export default PopUpDialog;

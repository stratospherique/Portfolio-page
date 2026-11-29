import React, { useState, useEffect } from 'react';
import { useSpring, animated } from 'react-spring';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import styled from 'styled-components';
import { useMediaQuery } from 'helpers/hooks';
import { BREAK_POINTS, theme } from 'helpers/constants';
import PopUpDialog from 'components/common/PopUpDialog';
import Button from 'components/common/Button';
import Logo from './Logo';
import NavElements from './NavElements';

const HeaderContainer = styled.header`
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-around;
  align-items: center;
  position: fixed;
  width: 100%;
  left: 0;
  background-color: ${props => (props.isScrolled ? theme.colors.fourth : theme.colors.secondary)};
  border-bottom: 2px solid;
  z-index: 1000;
`;

const AnimatedNav = animated(HeaderContainer);

const NavigationBar = () => {
  const isMobileView = useMediaQuery(`(max-width: ${BREAK_POINTS.sm}px)`);
  const [isScrolled, setIsScrolled] = useState(window.scrollY > 100);
  const [toggled, setToggled] = useState(false);

  const props = useSpring({
    padding: isMobileView || isScrolled ? 7 : 14,
    borderColor: isMobileView || isScrolled ? theme.colors.primary : theme.colors.fourth,
    backgroundColor: isMobileView || isScrolled ? theme.colors.fourth : theme.colors.secondary,
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavOpen = () => {
    setToggled(true);
  };

  const handleNavClose = () => {
    setToggled(false);
  };

  return (
    <>
      <AnimatedNav style={props} isScrolled={isMobileView || isScrolled}>
        <Logo />
        {
          !isMobileView && <NavElements isScrolled={isScrolled} />
        }
        {
          isMobileView && (
          <Button
            size="large"
            Icon={({ size }) => (
              <FontAwesomeIcon icon={faBars} size={size} />
            )}
            action={handleNavOpen}
            padding={1}
          />
          )
        }
      </AnimatedNav>
      {
        isMobileView && toggled && (
          <PopUpDialog
            onClose={handleNavClose}
            ariaLabel="Site navigation"
            style={{
              justifyContent: 'flex-start',
            }}
          >
            <NavElements handlePopupClose={handleNavClose} isMobileView={isMobileView} />
          </PopUpDialog>
        )
        }
    </>
  );
};

export default NavigationBar;

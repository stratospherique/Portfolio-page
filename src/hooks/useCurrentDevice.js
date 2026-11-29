import { useMediaQuery } from 'helpers/hooks';
import { theme } from '../helpers/constants';

const useCurrentDevice = () => ({
  isMobileView: useMediaQuery(`(max-width: ${theme.breakpoints.md}px)`),
  isTabletView: useMediaQuery(`(min-width: ${theme.breakpoints.md}px) and (max-width: ${theme.breakpoints.lg}px)`),
  isLaptopView: useMediaQuery(`(min-width: ${theme.breakpoints.lg}px) and (max-width: ${theme.breakpoints.xl}px)`),
  isLargeView: useMediaQuery(`(min-width: ${theme.breakpoints.lg}px)`),
});

export default useCurrentDevice;

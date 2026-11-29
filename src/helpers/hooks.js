import { useState, useEffect } from 'react';

const useMediaQuery = query => {
  const [isMatch, setIsMatch] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = e => setIsMatch(e.matches);
    setIsMatch(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return isMatch;
};

// eslint-disable-next-line
export { useMediaQuery };

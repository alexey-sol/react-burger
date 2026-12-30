import { useCallback, useMemo, useState } from 'react';

export const useToggle = (
  initialValue = false
): {
  isOn: boolean;
  on: () => void;
  off: () => void;
  toggle: () => void;
} => {
  const [isOn, setIsOn] = useState<boolean>(initialValue);

  const toggle = useCallback(() => {
    setIsOn((prevValue) => !prevValue);
  }, []);

  const on = useCallback(() => {
    setIsOn(true);
  }, []);

  const off = useCallback(() => {
    setIsOn(false);
  }, []);

  return useMemo(() => ({ isOn, on, off, toggle }), [isOn, on, off, toggle]);
};

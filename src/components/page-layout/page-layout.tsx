import { clsx } from 'clsx';

import type { FC, PropsWithChildren } from 'react';

import styles from './page-layout.module.css';

export const PageLayout: FC<PropsWithChildren<{ className?: string }>> = ({
  children,
  className,
}) => {
  return <main className={clsx(styles.main, className)}>{children}</main>;
};

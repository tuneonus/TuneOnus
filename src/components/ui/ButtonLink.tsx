import React from 'react';
import styles from './Button.module.css';

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
}

/** Anchor styled like <Button>, for CTAs that navigate to another page or site. */
export function ButtonLink({ className = '', variant = 'primary', size = 'md', external = false, children, ...props }: ButtonLinkProps) {
  return (
    <a
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

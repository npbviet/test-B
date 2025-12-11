// components/Card/Card.tsx
import styles from "./Card.module.scss";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
}

export default function Card({
  children,
  variant = "primary",
  className = "",
  ...props
}: CardProps) {

  const classNames = [
    styles.card,
    styles[`card--${variant}`],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
}


import clsx from "clsx";
import styles from "./Button.module.scss";
import type { ButtonProps } from "./Button.types";

export function Button({ children, variant = "primary", className, ...rest }: ButtonProps) {
  return (
    <button className={clsx(styles.button, styles[variant], className)} {...rest}>
      {children}
    </button>
  );
}

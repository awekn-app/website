import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Button.module.css";

/**
 * The site's two buttons (PLAN 5.4). `primary` is the heat (the store key, one per viewport: use
 * StoreCTA for it, which also counts the click); `secondary` is graphite. A link when `href` is set,
 * a button otherwise. No outlines, no trailing arrows, no icon circles.
 */
export type ButtonVariant = "primary" | "secondary";

type Common = {
  variant?: ButtonVariant;
  size?: "default" | "small";
  block?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function buttonClass(variant: ButtonVariant = "secondary", size: "default" | "small" = "default", block = false, extra?: string) {
  return [styles.button, styles[variant], size === "small" ? styles.small : "", block ? styles.block : "", extra ?? ""]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: AsLink | AsButton) {
  const { variant = "secondary", size = "default", block = false, className, children, ...rest } = props;
  const cls = buttonClass(variant, size, block, className);
  if (typeof rest.href === "string") {
    const a = rest as ComponentPropsWithoutRef<"a">;
    const external = /^https?:/.test(a.href ?? "");
    return (
      <a {...a} className={cls} {...(external ? { rel: a.rel ?? "noopener" } : null)}>
        {children}
      </a>
    );
  }
  const b = rest as ComponentPropsWithoutRef<"button">;
  return (
    <button type="button" {...b} className={cls}>
      {children}
    </button>
  );
}

/** Two buttons side by side (never more). */
export function ButtonRow({ children, center = false, className }: { children: ReactNode; center?: boolean; className?: string }) {
  return <div className={[styles.row, center ? styles.center : "", className ?? ""].filter(Boolean).join(" ")}>{children}</div>;
}

export const buttonStyles = styles;

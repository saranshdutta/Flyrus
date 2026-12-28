import type { ComponentPropsWithoutRef } from "react";

const styles = {
  primary:
    "bg-flame text-ink hover:bg-white focus-visible:outline-white",
  outline:
    "border border-white/45 text-white hover:border-white hover:bg-white hover:text-ink",
} as const;

interface ButtonLinkProps extends ComponentPropsWithoutRef<"a"> {
  variant?: keyof typeof styles;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm px-6 py-3 text-base font-semibold transition-colors duration-300 ${styles[variant]} ${className}`}
      {...props}
    />
  );
}

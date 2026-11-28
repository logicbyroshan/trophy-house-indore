import React from "react";

export type ContainerSize = "sm" | "md" | "lg" | "shell" | "full";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  as?: "div" | "section" | "article";
}

const SIZE_MAP: Record<ContainerSize, string> = {
  sm: "max-w-container-sm",
  md: "max-w-container-md",
  lg: "max-w-container-lg",
  shell: "max-w-shell",
  full: "max-w-full",
};

export default function Container({
  size = "shell",
  as: Component = "div",
  className = "",
  children,
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${SIZE_MAP[size]} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}

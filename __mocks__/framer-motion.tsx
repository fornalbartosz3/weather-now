import React from "react";

const createComponent =
  (tag: string) =>
  ({ children, ...props }: React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }) =>
    React.createElement(tag, props, children);

export const motion = new Proxy(
  {},
  {
    get: (_target, prop: string) => createComponent(prop),
  }
);

export const AnimatePresence = ({ children }: { children: React.ReactNode }) => <>{children}</>;

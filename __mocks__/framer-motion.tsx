import React from "react";

const MOTION_PROPS = new Set([
  "initial", "animate", "exit", "variants", "transition",
  "whileHover", "whileTap", "whileInView", "whileFocus",
  "whileDrag", "layout", "layoutId", "onAnimationComplete",
  "onAnimationStart", "onDragStart", "onDragEnd", "drag",
]);

// Cache so the same element type always returns the same component reference.
// Without this, React sees a new component type on every render and unmounts/remounts.
const componentCache = new Map<string, ReturnType<typeof React.forwardRef>>();

const createMotionProxy = () =>
  new Proxy({} as Record<string, React.FC>, {
    get: (_target, prop: string) => {
      if (componentCache.has(prop)) return componentCache.get(prop)!;
      const Component = React.forwardRef(
        (props: Record<string, unknown>, ref: React.Ref<unknown>) => {
          const { children, ...rest } = props;
          const cleanProps = Object.fromEntries(
            Object.entries(rest).filter(([key]) => !MOTION_PROPS.has(key))
          );
          return React.createElement(prop, { ...cleanProps, ref }, children as React.ReactNode);
        }
      );
      componentCache.set(prop, Component);
      return Component;
    },
  });

export const motion = createMotionProxy();
export const AnimatePresence = ({ children }: { children: React.ReactNode }) => <>{children}</>;
export const useMotionValue = (initial: number) => ({ get: () => initial, set: () => {} });
export const useTransform = () => ({ get: () => 0 });
export const useSpring = () => ({ get: () => 0 });
export const useAnimation = () => ({ start: () => Promise.resolve(), stop: () => {} });
export const useInView = () => true;

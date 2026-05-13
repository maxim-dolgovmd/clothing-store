import type React from "react";
import styles from "./Container.module.css";

const sizeMap = {
  sm: styles["container-s"],
  md: styles["container-m"],
  lg: styles["container-l"],
  xl: styles["container-xl"],
};

interface ContainerProps {
  children: React.ReactNode;
  size?: keyof typeof sizeMap;
}

export function Container({ children, size = "lg" }: ContainerProps) {
  return (
    <div className={`${styles["container"]} ${sizeMap[size]}`}>{children}</div>
  );
}

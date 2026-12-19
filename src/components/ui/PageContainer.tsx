
import { type ReactNode } from "react";

type ContainerWidth = "lg" | "xl" | "2xl" | "full";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  maxWidth?: ContainerWidth;
}

const widthStyles: Record<ContainerWidth, string> = {
  lg: "max-w-5xl",
  xl: "max-w-7xl",
  "2xl": "max-w-[1440px]",
  full: "max-w-none",
};

function PageContainer({
  children,
  className = "",
  maxWidth = "2xl",
}: PageContainerProps) {
  return (
    <main
      className={`
        mx-auto w-full min-w-0
        px-4 py-5
        sm:px-6 sm:py-7
        lg:px-8 lg:py-8
        ${widthStyles[maxWidth]}
        ${className}
      `}
    >
      {children}
    </main>
  );
}

export default PageContainer;

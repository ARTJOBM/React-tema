import { useEffect } from "react";

type ThemeProps = {
  theme: string;
  children: React.ReactNode;
};

export default function Theme({ theme, children }: ThemeProps) {
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return <div className={`theme-wrapper ${theme}`}>{children}</div>;
}
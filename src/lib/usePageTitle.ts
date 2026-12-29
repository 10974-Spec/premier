import { useEffect } from "react";

export const usePageTitle = (title: string) => {
  useEffect(() => {
    document.title = title === "Home"
      ? "GLC Consulting | Churchill Okore Global Leadership Consulting"
      : `${title} | GLC Consulting`;
  }, [title]);
};

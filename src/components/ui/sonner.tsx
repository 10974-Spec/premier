import { Toaster as Sonner } from "sonner";

const Toaster = () => (
  <Sonner
    position="bottom-right"
    toastOptions={{
      classNames: {
        toast: "font-body border-border bg-background text-foreground shadow-lg",
        description: "text-muted-foreground",
      },
    }}
  />
);

export { Toaster };

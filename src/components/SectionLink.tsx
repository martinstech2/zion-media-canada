import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href" | "onClick"> & {
  to: "services" | "contact";
  prepare: () => void;
};

// Keep native hash navigation and browser history. Modified clicks should
// never change the current tab's selected service or draft.
export function SectionLink({ to, prepare, ...props }: Props) {
  return (
    <a
      {...props}
      href={`#${to}`}
      onClick={(e) => {
        if (!e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) prepare();
      }}
    />
  );
}

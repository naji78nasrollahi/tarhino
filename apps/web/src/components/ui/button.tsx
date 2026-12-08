import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Button variants tuned to ChatGPT app proportions & mobile-first touch targets:
 * - Pill-first (`rounded-full`) for primary actions, chips, and circular composer controls
 * - 40px default height (44px lg for mobile CTAs, 32px sm/icon-sm for inline composer controls)
 */
const buttonVariants = cva(
  "focus-visible:ring-ring inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,transform] duration-150 outline-none select-none focus-visible:ring-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[18px]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground rounded-full hover:opacity-90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-full",
        outline: "border-border text-foreground hover:bg-accent rounded-full border bg-transparent",
        secondary: "bg-secondary text-secondary-foreground hover:bg-accent rounded-full",
        ghost: "text-foreground hover:bg-accent rounded-xl",
        chip: "border-border bg-card text-foreground hover:bg-accent rounded-full border shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
        link: "text-foreground rounded-md underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-11 px-5 text-[15px]",
        icon: "size-10 rounded-full md:size-9",
        "icon-sm": "size-8 rounded-full",
        "icon-lg": "size-11 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

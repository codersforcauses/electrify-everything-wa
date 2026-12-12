import Image, { StaticImageData } from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "@/styles/components/card.module.css";

/*
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      className,
    )}
    {...props}
  />
));
Card.displayName = "Card"; */

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { CardContent, CardDescription, CardFooter, CardHeader, CardTitle };

/**
 * Interface that contains fields for a card.
 */
export interface CardProp {
  image: StaticImageData;
  alt: string;
  title: string;
  body: string;
}

/** A Placeholder Card component for the front page.
 *
 * @param param0 CardProp which contain fields for the card
 * @returns
 */
export function Card({ image, alt, title, body }: CardProp) {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-img"]}>
        <Image src={image} alt={alt} />
      </div>
      <div className={styles["card-body"]}>
        <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
        <p>{body}</p>
      </div>
    </div>
  );
}

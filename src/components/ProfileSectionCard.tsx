import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/common/lib/utils";
import { Card } from "@/components/ui/card";

type ProfileSectionCardProps = {
  /** Small label above the heading (14px). */
  eyebrow: string;
  /** Main heading (18px, bold). */
  title: string;
  subtitle?: string;
  children: ReactNode;
  image: { src: string; alt: string };
  /** Which side the image sits on from medium screens up; on mobile it stacks on top. */
  imageSide: "left" | "right";
};

export function ProfileSectionCard({
  eyebrow,
  title,
  subtitle,
  children,
  image,
  imageSide,
}: ProfileSectionCardProps) {
  return (
    <Card className="overflow-hidden">
      <div
        className={cn(
          "flex flex-col gap-6 p-6 md:items-center md:gap-10 md:p-10",
          imageSide === "right" ? "md:flex-row" : "md:flex-row-reverse",
        )}
      >
        <div className="flex flex-1 flex-col gap-3">
          <p className="text-sm font-medium tracking-wide text-muted-foreground">{eyebrow}</p>
          <h2 className="text-lg font-bold">{title}</h2>
          {subtitle && <p className="text-base font-medium">{subtitle}</p>}
          <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
            {children}
          </div>
        </div>
        <div className="order-first flex justify-center md:order-none md:w-2/5">
          <Image
            src={image.src}
            alt={image.alt}
            width={400}
            height={320}
            className="h-auto w-full max-w-xs rounded-lg md:max-w-none"
          />
        </div>
      </div>
    </Card>
  );
}

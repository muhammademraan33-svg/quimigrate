import Image from "next/image";
import { site } from "@/content/site";

/**
 * Brand lockup: the official Quimigrate wordmark (public/logo.png) plus the
 * ".AI" sub-brand tag. Designed for dark surfaces (header / footer).
 */
export function Logo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Image
        src="/logo.png"
        alt={`${site.brand.name} logo`}
        width={2048}
        height={671}
        priority={priority}
        className="h-7 w-auto sm:h-8"
      />
      <span className="-ml-0.5 text-lg font-semibold tracking-tight text-brand-400 sm:text-xl">
        {site.brand.nameAccent}
      </span>
    </span>
  );
}

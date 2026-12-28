import type { MediaCredit } from "@/config/media";
import { site } from "@/config/site";

/** Small on-picture credit, only for licences that require one. */
export function Credit({
  credit,
  className = "",
}: {
  credit: MediaCredit;
  className?: string;
}) {
  if (!credit.mustCredit) return null;
  return (
    <span className={`text-xs text-mist ${className}`}>
      {site.gallery.photoCredit} {credit.author}, {credit.license}
    </span>
  );
}

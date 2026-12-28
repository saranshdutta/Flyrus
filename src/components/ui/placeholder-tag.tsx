import { site } from "@/config/site";

/** Marks a contact detail that still needs its real value in site.ts. */
export function PlaceholderTag() {
  return (
    <span className="rounded-sm border border-dashed border-mist px-1.5 py-0.5 text-xs text-mist">
      {site.placeholderTag}
    </span>
  );
}

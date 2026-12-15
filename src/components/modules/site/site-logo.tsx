import { SITE } from "@/content/site";

// Text wordmark in the brand font (Outfit, not the site's Geist): the given name in regular weight,
// the family name in bold with the accent gradient that the favicon also uses. It steps down a
// size at lg, where the desktop menu first appears and space is tightest.
export default function SiteLogo() {
  return (
    <span className="font-brand text-base tracking-tight whitespace-nowrap text-fg sm:text-lg lg:text-base xl:text-lg">
      {SITE.givenName}{" "}
      <span className="bg-linear-to-r from-accent to-accent-2 bg-clip-text font-bold text-transparent">
        {SITE.familyName}
      </span>
    </span>
  );
}

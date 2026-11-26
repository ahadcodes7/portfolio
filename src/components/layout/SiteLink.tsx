import type { ComponentPropsWithoutRef } from "react";
import { Link, useLocation } from "react-router-dom";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

/**
 * One link component for every site link:
 * - "#section" on the home page → native in-page anchor (smooth scroll)
 * - "#section" elsewhere → client-side navigation to "/#section"
 * - "/path" → client-side route link
 */
const SiteLink = ({ href, ...rest }: Props) => {
  const { pathname } = useLocation();

  if (href.startsWith("#")) {
    return pathname === "/" ? <a href={href} {...rest} /> : <Link to={`/${href}`} {...rest} />;
  }
  return <Link to={href} {...rest} />;
};

export default SiteLink;

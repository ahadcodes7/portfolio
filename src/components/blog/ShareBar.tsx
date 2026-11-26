import { useEffect, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { person } from "../../data/profile";
import { track } from "../../lib/analytics";

/** Share links for a post. Always shares the canonical abdulahad.me URL, never the current host. */
const ShareBar = ({ slug, title }: { slug: string; title: string }) => {
  const url = `${person.siteUrl}/blog/${slug}`;
  const [copied, setCopied] = useState(false);
  const canNativeShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      track("post-share", { slug, network: "copy" });
    } catch {
      /* clipboard unavailable: the external share links still work */
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title, url });
      track("post-share", { slug, network: "native" });
    } catch {
      /* user cancelled */
    }
  };

  const linkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const x = `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
  const btn = "btn btn-outline btn-sm gap-2 border-base-content/20";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-semibold">Share this post</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={copy} className={btn}>
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
          {copied ? "Copied" : "Copy link"}
        </button>
        <a
          href={linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className={btn}
          onClick={() => track("post-share", { slug, network: "linkedin" })}
        >
          <FaLinkedin className="size-4" aria-hidden="true" />
          LinkedIn
        </a>
        <a
          href={x}
          target="_blank"
          rel="noopener noreferrer"
          className={btn}
          onClick={() => track("post-share", { slug, network: "x" })}
        >
          <FaXTwitter className="size-4" aria-hidden="true" />X
        </a>
        {canNativeShare && (
          <button type="button" onClick={nativeShare} className={btn}>
            <Share2 className="size-4" aria-hidden="true" />
            Share…
          </button>
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
};

export default ShareBar;

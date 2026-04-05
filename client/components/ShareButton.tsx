"use client";

import Image from "next/image";

interface ShareButtonProps {
  title: string;
  text: string;
  url?: string;
}

export default function ShareButton({ title, text, url }: ShareButtonProps) {
  const handleShare = async () => {
    const shareData: ShareData = {
      title,
      text,
      url: url ?? window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if ((err as DOMException).name !== "AbortError") {
          console.error("[ShareButton] navigator.share failed:", err);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.url ?? "");
        alert("הקישור הועתק ללוח");
      } catch {
        console.error("[ShareButton] clipboard copy failed");
      }
    }
  };

  return (
    <button
      onClick={handleShare}
      aria-label="שתף כתבה"
      title="שתף"
      className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors border border-gray-200 rounded-full px-3 py-1.5 bg-white hover:border-blue-300"
    >
      <Image
        src="https://images.maariv.co.il/image/upload/e_make_transparent:10/873147.svg"
        alt="שתף"
        width={18}
        height={18}
        unoptimized
      />
      <span>שתף</span>
    </button>
  );
}

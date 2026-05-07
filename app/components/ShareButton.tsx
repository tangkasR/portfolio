"use client";

import { useState } from "react";
import { RiShareLine, RiCheckLine } from "react-icons/ri";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handle = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = window.location.href;

      document.body.appendChild(textArea);

      textArea.select();

      document.execCommand("copy");

      document.body.removeChild(textArea);
    }

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <button
      onClick={handle}
      data-hover
      className="w-fit h-fit flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] text-white/35 hover:text-white hover:border-violet-500/25 transition-all text-sm"
    >
      {copied ? (
        <RiCheckLine size={14} className="text-green-400" />
      ) : (
        <RiShareLine size={14} />
      )}

      {copied ? "Link copied!" : "Copy link"}
    </button>
  );
}
// "use client";
// import { useState } from "react";
// import { RiShareLine, RiCheckLine } from "react-icons/ri";

// export default function ShareButton() {
//   const [copied, setCopied] = useState(false);
//   const handle = () => {
//     if (typeof window !== "undefined") {
//       navigator.clipboard.writeText(window.location.href);
//     }
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };
//   return (
//     <button
//       onClick={handle}
//       data-hover
//       className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] text-white/35 hover:text-white hover:border-violet-500/25 transition-all text-sm"
//     >
//       {copied ? (
//         <RiCheckLine size={14} className="text-green-400" />
//       ) : (
//         <RiShareLine size={14} />
//       )}
//       {copied ? "Link copied!" : "Copy link"}
//     </button>
//   );
// }

"use client";

import { formatTS } from "@/lib/formatter-code";
import { useEffect, useState } from "react";

const SPEED = 12;

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export default function CodeBlock({ code }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    let cancelled = false;

    function type() {
      if (cancelled) return;
      if (index <= code.length) {
        const partial = code.slice(0, index);
        // Show escaped partial while typing (cheap)
        setDisplayed(escapeHtml(partial));
        index++;
        setTimeout(type, SPEED);
      } else {
        // Typing finished — format once on idle to avoid blocking
        const doFormat = () => {
          if (cancelled) return;
          try {
            setDisplayed(formatTS(code));
          } catch (e) {
            setDisplayed(escapeHtml(code));
          }
        };

        if (typeof requestIdleCallback === "function") {
          requestIdleCallback(doFormat, { timeout: 1000 });
        } else {
          setTimeout(doFormat, 0);
        }
      }
    }

    type();

    return () => {
      cancelled = true;
    };
  }, [code]);

  return (
    <pre>
      <code
        className="whitespace-pre"
        dangerouslySetInnerHTML={{ __html: displayed }}
      />
    </pre>
  );
}

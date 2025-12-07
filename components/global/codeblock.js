"use client";

import { formatTS } from "@/lib/formatter-code";
import { useEffect, useState } from "react";

const SPEED = 12;

export default function CodeBlock({ code }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;

    function type() {
      if (index <= code.length) {
        const partial = code.slice(0, index);
        setDisplayed(formatTS(partial));
        index++;
        setTimeout(type, SPEED);
      }
    }

    type();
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

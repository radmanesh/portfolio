"use client";

import NextError from "next/error";

export default function GlobalError() {
  return (
    // global-error must include html and body tags
    <html lang="en">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}

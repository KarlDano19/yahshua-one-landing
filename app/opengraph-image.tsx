import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "YAHSHUA One — Payroll, HR, accounting and personal records for the Philippines";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const font = await readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Medium.ttf"));
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#FAFAF7",
        color: "#14161A",
        padding: 74,
        fontFamily: "Geist",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", fontSize: 34 }}>
        YAHSHUA <span style={{ color: "#007493", marginLeft: 8 }}>One</span>
      </div>
      <div
        style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.04, letterSpacing: "-0.035em" }}
      >
        <span>Your whole back office,</span>
        <span style={{ color: "#007493" }}>on one page.</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 24,
          borderTop: "2px solid #D6D3CA",
          fontSize: 26,
        }}
      >
        <span>Payroll · HR · Accounting · BIR · Personal records</span>
        <span>yahshua.one</span>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Geist", data: font, weight: 500 }] },
  );
}

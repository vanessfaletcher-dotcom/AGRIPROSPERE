import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 112,
          background: "linear-gradient(145deg, #062f1b 0%, #08752d 100%)",
        }}
      >
        <svg width="430" height="430" viewBox="0 0 64 64" fill="none">
          <path d="M8 47C5 28 16 9 35 6" stroke="#d9e96a" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M12 52 28 14h8l17 38H42l-4-10H25l-4 10Z" fill="#f5fff0" />
          <path d="M27 34h8l-4-11Z" fill="#08752d" />
          <path d="M34 25C33 14 42 8 56 7c-1 14-8 21-21 21 5-8 10-12 18-16-8 2-14 6-19 13Z" fill="#7bd33a" stroke="#d6f4a4" strokeWidth=".6" strokeLinejoin="round" />
          <path d="M12 52c9-11 19-15 31-13-10 3-18 8-25 15Z" fill="#42a91c" />
        </svg>
      </div>
    ),
    { ...size },
  );
}

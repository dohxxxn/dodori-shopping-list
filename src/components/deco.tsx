"use client";

// 그림책 스타일 공용 요소: 굵고 일정한 외곽선 + 납작한 단색 면.
// 마스코트: 기본은 오리지널 캐릭터 "봉봉이"(장바구니 봉투).
// 직접 준비한 그림을 쓰려면 public/custom/ 에 파일을 넣고 경로를 적는다. 비워 두면 봉봉이가 나온다.
export const CUSTOM_IMAGES: { header: string | null; checkOn: string | null; checkOff: string | null } = {
  header: "/custom/header.png",
  checkOn: "/custom/check-on.png",
  checkOff: "/custom/check-off.png", 
};

export const LINE = "#2A1E17";

type IconProps = { color: string; size?: number; className?: string; line?: string };

export function Tulip({ color, size = 40, className, line = LINE, open = true }: IconProps & { open?: boolean }) {
  return (
    <svg viewBox="0 0 40 52" width={size} height={size * 1.3} className={className} aria-hidden>
      <path d="M20 30v18" stroke={line} strokeWidth="3" strokeLinecap="round" />
      <path d="M20 46c-6 0-12-3-14-9 6-1 12 2 14 9zM20 46c6 0 12-3 14-9-6-1-12 2-14 9z" fill="#3E8E4F" stroke={line} strokeWidth="2.6" strokeLinejoin="round" />
      {open ? (
        <path d="M10 22V8l5 5 5-7 5 7 5-5v14c0 5-4.5 9-10 9s-10-4-10-9z" fill={color} stroke={line} strokeWidth="2.8" strokeLinejoin="round" />
      ) : (
        <path d="M13 22c0-8 3-14 7-16 4 2 7 8 7 16 0 4-3 7-7 7s-7-3-7-7z" fill={color} stroke={line} strokeWidth="2.8" strokeLinejoin="round" />
      )}
    </svg>
  );
}

export function Butterfly({ color, size = 40, className, line = LINE }: IconProps) {
  return (
    <svg viewBox="0 0 48 40" width={size} height={size * 0.83} className={className} aria-hidden>
      <path d="M22 10c-2-4-5-6-8-7M26 10c2-4 5-6 8-7" stroke={line} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <ellipse cx="15" cy="15" rx="10" ry="8" fill={color} stroke={line} strokeWidth="2.8" transform="rotate(-20 15 15)" />
      <ellipse cx="33" cy="15" rx="10" ry="8" fill={color} stroke={line} strokeWidth="2.8" transform="rotate(20 33 15)" />
      <ellipse cx="17" cy="28" rx="7.5" ry="6.5" fill={color} stroke={line} strokeWidth="2.8" transform="rotate(20 17 28)" />
      <ellipse cx="31" cy="28" rx="7.5" ry="6.5" fill={color} stroke={line} strokeWidth="2.8" transform="rotate(-20 31 28)" />
      <rect x="21.5" y="10" width="5" height="24" rx="2.5" fill={line} />
    </svg>
  );
}

export function Leaf({ color, size = 56, className, line = LINE }: IconProps) {
  return (
    <svg viewBox="0 0 64 34" width={size} height={size * 0.53} className={className} aria-hidden>
      <path d="M2 17h8" stroke={line} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M8 17C18 3 46 3 60 17 46 31 18 31 8 17z" fill={color} stroke={line} strokeWidth="2.8" strokeLinejoin="round" />
    </svg>
  );
}

export function Cloud({ color = "#FFF6C9", size = 110, className }: { color?: string; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 110 56" width={size} height={size * 0.51} className={className} aria-hidden>
      <path d="M18 50c-10 0-16-7-16-15s7-14 16-13c2-11 12-19 24-17 6-6 18-6 25 1 10-3 22 3 24 14 11 0 17 8 17 15s-6 15-16 15z" fill={color} />
    </svg>
  );
}

export function Sun({ size = 64, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden>
      <circle cx="32" cy="32" r="18" fill="#F26A21" stroke={LINE} strokeWidth="3" />
    </svg>
  );
}

type Pose = "cheer" | "stand" | "wave";

function MascotSvg({ size, pose, bag, cheek }: { size: number; pose: Pose; bag: string; cheek: string }) {
  const arms: Record<Pose, [string, string]> = {
    cheer: ["M18 52C8 46 6 34 10 26", "M82 52c10-6 12-18 8-26"],
    stand: ["M17 56c-7 6-8 14-4 18", "M83 56c7 6 8 14 4 18"],
    wave: ["M17 56c-7 6-8 14-4 18", "M82 52c10-6 12-18 8-26"],
  };
  return (
    <svg viewBox="0 0 100 112" width={size} height={size * 1.12} aria-label="마스코트 봉봉이">
      {/* 손잡이 */}
      <path d="M34 32c0-20 12-20 12 0M54 32c0-20 12-20 12 0" fill="none" stroke={LINE} strokeWidth="4.5" strokeLinecap="round" />
      {/* 팔 */}
      {arms[pose].map((d) => (
        <path key={d} d={d} fill="none" stroke={LINE} strokeWidth="9" strokeLinecap="round" />
      ))}
      {arms[pose].map((d) => (
        <path key={d + "f"} d={d} fill="none" stroke={bag} strokeWidth="4" strokeLinecap="round" />
      ))}
      {/* 발 */}
      <rect x="30" y="88" width="16" height="16" rx="7" fill={bag} stroke={LINE} strokeWidth="4" />
      <rect x="54" y="88" width="16" height="16" rx="7" fill={bag} stroke={LINE} strokeWidth="4" />
      {/* 몸통(봉투) */}
      <path d="M23 30h54c3 0 5 2 5 5l4 52c0 5-3 8-8 8H22c-5 0-8-3-8-8l4-52c0-3 2-5 5-5z" fill={bag} stroke={LINE} strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M19 41h62" stroke={LINE} strokeWidth="3" strokeLinecap="round" opacity=".35" />
      {/* 얼굴 */}
      <circle cx="39" cy="60" r="3.6" fill={LINE} />
      <circle cx="61" cy="60" r="3.6" fill={LINE} />
      <circle cx="31" cy="69" r="4.5" fill={cheek} />
      <circle cx="69" cy="69" r="4.5" fill={cheek} />
      <path d="M45 69q5 5 10 0" fill="none" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** 상단에 작게 들어가는 마스코트. size = 가로 폭(px) */
export function Mascot({ size = 64, pose = "cheer", bag = "#E9B07A", cheek = "#F6A3A3" }: { size?: number; pose?: Pose; bag?: string; cheek?: string }) {
  if (CUSTOM_IMAGES.header)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={CUSTOM_IMAGES.header} alt="" draggable={false} style={{ width: size, height: "auto" }} />;
  return <MascotSvg size={size} pose={pose} bag={bag} cheek={cheek} />;
}

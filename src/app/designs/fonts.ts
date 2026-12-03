import { Jua, Gowun_Dodum, Gaegu, Do_Hyeon, Hi_Melody, Sunflower } from "next/font/google";

// 한글 글리프는 unicode-range로 나눠서 필요할 때 받아온다 (preload 끔)
export const jua = Jua({ weight: "400", preload: false, display: "swap" });
export const gowun = Gowun_Dodum({ weight: "400", preload: false, display: "swap" });
export const gaegu = Gaegu({ weight: ["400", "700"], preload: false, display: "swap" });
export const doHyeon = Do_Hyeon({ weight: "400", preload: false, display: "swap" });
export const hiMelody = Hi_Melody({ weight: "400", preload: false, display: "swap" });
export const sunflower = Sunflower({ weight: ["300", "500", "700"], preload: false, display: "swap" });

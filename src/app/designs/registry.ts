import type { ComponentType } from "react";
import Meadow from "./drafts/Meadow";
import BoardBook from "./drafts/BoardBook";
import YellowLeaves from "./drafts/YellowLeaves";
import TulipGarden from "./drafts/TulipGarden";
import ButterflySky from "./drafts/ButterflySky";
import B1ColorCards from "./drafts/b/B1ColorCards";
import F1Basic from "./drafts/b/F1Basic";
import F2Compact from "./drafts/b/F2Compact";
import F3RightFace from "./drafts/b/F3RightFace";
import B2Ribbons from "./drafts/b/B2Ribbons";
import B3ButterflyBasket from "./drafts/b/B3ButterflyBasket";
import B4StickyStickers from "./drafts/b/B4StickyStickers";

export type Draft = {
  id: string;
  name: string;
  concept: string;
  details: string[];
  font: string;
  palette: { name: string; hex: string }[];
  Component: ComponentType;
  /** 이전 라운드 시안 */
  old?: boolean;
};

const bPalette = [
  { name: "Paper", hex: "#FFFFFF" },
  { name: "Picture Yellow", hex: "#FFC93C" },
  { name: "Tangerine", hex: "#F2702A" },
  { name: "Book Blue", hex: "#2F6BC0" },
  { name: "Grass", hex: "#2E8B4E" },
  { name: "Ink", hex: "#2A1E17" },
];
const common = "공통: 흰 바탕 + 마스코트와 나비 4마리 헤더, 세로 스크롤, 하단 고정 추가 바(장소 고르기 → 둥근 입력창 → 동그란 +), 링크 복사 버튼 없음";

const fCommon = "공통: B-1 색 카드 + 흰 바탕 + 마스코트와 나비 헤더 + 하단 추가 바. 체크는 얼굴(하얀 얼굴 → 갈색으로 칠해지고 볼이 발그레), 사용자가 장소를 추가할 수 있음";

// 공통: 굵고 일정한 외곽선, 납작한 단색, 튤립·나비·나뭇잎 같은 그림책 소품, 상단의 작은 마스코트
export const drafts: Draft[] = [
  {
    id: "f1",
    name: "① 기본",
    concept: "B-1 그대로, 체크 자리에 얼굴. 목록 맨 끝 점선 카드를 누르면 그 자리에서 새 장소 이름을 쓴다",
    details: ["얼굴: 왼쪽, 34px", "장소 추가: 목록 끝 점선 카드", "산 물건: 목록 아래로 내려가며 취소선", fCommon],
    font: "Do Hyeon",
    palette: bPalette,
    Component: F1Basic,
  },
  {
    id: "f2",
    name: "② 긴 목록용",
    concept: "줄 간격을 줄이고, 산 물건은 '산 물건 n개' 아래로 접어서 살 것만 보인다. 10개 넘는 장소에 맞춤",
    details: ["얼굴: 왼쪽, 28px (촘촘)", "장소 추가: 하단 바 칩 줄 끝 '+ 장소'", "진행도: 초록 막대", fCommon],
    font: "Do Hyeon",
    palette: bPalette,
    Component: F2Compact,
  },
  {
    id: "f3",
    name: "③ 오른쪽 큰 얼굴",
    concept: "물건 이름은 왼쪽에 크게, 얼굴은 오른손 엄지가 닿는 오른쪽에 크게. '+ 장소'를 누르면 아래에서 시트가 올라온다",
    details: ["얼굴: 오른쪽, 40px", "장소 추가: 목록 위 버튼 → 아래 시트", "산 물건: 목록 아래로 내려가며 취소선", fCommon],
    font: "Do Hyeon",
    palette: bPalette,
    Component: F3RightFace,
  },
  {
    id: "b1",
    name: "B-1 색 카드",
    concept: "원본 B의 색 페이지를 세로로 쌓은 버전. 장소마다 노랑·주황·파랑 카드, 이름을 누르면 접힌다",
    details: ["목록: 색 카드 안에 흰 목록", "체크: 굵은 동그라미가 카드 색으로", "진행도: 동그란 숫자 스티커", "추가 바: 위에 장소 칩 줄", common],
    font: "Do Hyeon",
    palette: bPalette,
    Component: B1ColorCards,
    old: true,
  },
  {
    id: "b2",
    name: "B-2 색 리본",
    concept: "카드 없이 흰 종이 그대로. 장소 이름은 나비가 달린 색 리본, 물건은 점선 줄 위에 놓인다",
    details: ["목록: 리본 머리 + 점선 줄", "체크: 둥근 네모가 기울며 색칠", "진행도: 리본 안 숫자 + 헤더에 남은 개수", "추가 바: 입력창 안에 장소 고르기", common],
    font: "Do Hyeon",
    palette: bPalette,
    Component: B2Ribbons,
    old: true,
  },
  {
    id: "b3",
    name: "B-3 나비 바구니",
    concept: "살 것만 크게 보이고, 산 물건은 아래 '담았어요' 칸에 작은 스티커로 모인다. 산 만큼 나비가 색칠된다",
    details: ["목록: 흰 카드 + 담았어요 칸", "체크: 누르면 아래 스티커로 이동 (스티커 누르면 되돌리기)", "진행도: 나비 색칠", "추가 바: 위에 장소 칩 줄", common],
    font: "Do Hyeon",
    palette: bPalette,
    Component: B3ButterflyBasket,
    old: true,
  },
  {
    id: "b4",
    name: "B-4 스티커 이름표",
    concept: "스크롤해도 장소 이름표 스티커가 위에 붙어 있다. 물건마다 둥근 알약 칸, 체크하면 튤립이 핀다",
    details: ["목록: 고정되는 스티커 머리 + 알약 칸", "체크: 봉오리 → 튤립", "진행도: 숫자", "추가 바: 튤립 달린 장소 칩", common],
    font: "Do Hyeon",
    palette: bPalette,
    Component: B4StickyStickers,
    old: true,
  },
  {
    id: "meadow",
    name: "A. 봄 들판",
    concept: "노란 하늘과 연두 언덕 사이, 갈색 선의 파스텔 그림책. 체크하면 꽃봉오리가 튤립으로 핀다",
    details: ["레이아웃: 하늘 헤더 + 언덕 + 흰 카드 스택", "체크: 봉오리 → 활짝 핀 튤립", "진행도: 구름 배지 3/5", "외곽선: 갈색 (부드러운 느낌)"],
    font: "Jua (둥근 고딕)",
    palette: [
      { name: "Sunny Sky", hex: "#FFE36E" },
      { name: "Cloud Cream", hex: "#FFF6C9" },
      { name: "Meadow", hex: "#8FD19E" },
      { name: "Shirt Blue", hex: "#8BAEDB" },
      { name: "Tulip Pink", hex: "#F49AAE" },
      { name: "Cocoa Line", hex: "#6B3A1E" },
    ],
    Component: Meadow,
    old: true,
  },
  {
    id: "boardbook",
    name: "B. 원색 보드북",
    concept: "흰 종이에 검은 굵은 선과 원색. 장소마다 한 장씩 옆으로 넘기는 정사각 색 페이지",
    details: ["레이아웃: 나비가 맴도는 마스코트 + 가로로 넘기는 페이지", "체크: 굵은 동그라미가 페이지 색으로 채워짐", "진행도: 페이지 모서리 동그란 스티커 + 페이지 점", "외곽선: 검정"],
    font: "Do Hyeon (굵은 제목체)",
    palette: [
      { name: "Paper", hex: "#FFFFFF" },
      { name: "Picture Yellow", hex: "#FFC93C" },
      { name: "Tangerine", hex: "#F2702A" },
      { name: "Book Blue", hex: "#2F6BC0" },
      { name: "Grass", hex: "#2E8B4E" },
      { name: "Ink", hex: "#2A1E17" },
    ],
    Component: BoardBook,
    old: true,
  },
  {
    id: "yellowleaves",
    name: "C. 노란 낙엽",
    concept: "화면 전체가 진한 노란 그림책 한 페이지. 카드 없이 목록이 놓이고, 체크하면 나뭇잎이 초록으로 물든다",
    details: ["레이아웃: 단색 배경 위 플랫 목록 + 손으로 그은 밑줄 제목", "체크: 흰 나뭇잎 → 초록 나뭇잎", "진행도: 주운 나뭇잎 개수", "외곽선: 검정"],
    font: "Sunflower (산뜻한 고딕)",
    palette: [
      { name: "Picture Yellow", hex: "#FFC93C" },
      { name: "Butter Cream", hex: "#FFF3C4" },
      { name: "Leaf Green", hex: "#2E8B4E" },
      { name: "Tangerine", hex: "#F2702A" },
      { name: "Book Blue", hex: "#2F6BC0" },
      { name: "Ink", hex: "#2A1E17" },
    ],
    Component: YellowLeaves,
    old: true,
  },
  {
    id: "tulip",
    name: "D. 튤립 화단",
    concept: "장소마다 튤립 색이 하나씩. 탭이 튤립이고, 다 산 만큼 아래 화단에 꽃이 핀다",
    details: ["레이아웃: 튤립 폴더 탭 + 한 장소씩 보기", "체크: 둥근 네모가 튤립 색으로", "진행도: 화단에 피어나는 튤립", "외곽선: 검정 / 손글씨"],
    font: "Gaegu (손글씨)",
    palette: [
      { name: "Baby Sky", hex: "#CFE3F7" },
      { name: "Mint Grass", hex: "#A8DDB5" },
      { name: "Tulip Red", hex: "#F07C6C" },
      { name: "Tulip Yellow", hex: "#FFD35C" },
      { name: "Tulip Blue", hex: "#6E9BD6" },
      { name: "Ink", hex: "#2A1E17" },
    ],
    Component: TulipGarden,
    old: true,
  },
  {
    id: "butterfly",
    name: "E. 나비 하늘",
    concept: "하늘색 바탕에 장소를 2열 타일로 보고, 누르면 펼쳐진다. 체크하면 빈 자리에 나비가 날아와 앉는다",
    details: ["레이아웃: 2열 타일 ↔ 펼친 카드", "체크: 점선 자리에 나비가 날아옴", "진행도: 타일 위 나비 개수", "외곽선: 검정"],
    font: "Gowun Dodum (단정한 고딕)",
    palette: [
      { name: "Soft Sky", hex: "#BFD9F2" },
      { name: "Butter", hex: "#FFE58A" },
      { name: "Apricot", hex: "#F9A66C" },
      { name: "Petal Pink", hex: "#F6A9C0" },
      { name: "Leaf", hex: "#7CC38A" },
      { name: "Ink", hex: "#2A1E17" },
    ],
    Component: ButterflySky,
    old: true,
  },
];

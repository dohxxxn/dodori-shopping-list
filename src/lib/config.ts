// 이 앱은 리스트가 하나뿐이다. 제목·부제목·리스트 ID를 여기서 바꾼다.
export const APP_TITLE = "도도리 선물";
export const APP_SUBTITLE = "엄언 부탁해~";

/**
 * DB 안에서 이 리스트를 가리키는 ID (영문/숫자/-/_ 16자 이상).
 * 사이트 주소를 아는 사람은 누구나 볼 수 있으니, 바꾸고 싶으면 환경변수 NEXT_PUBLIC_LIST_ID 로 덮어쓴다.
 */
export const LIST_ID = process.env.NEXT_PUBLIC_LIST_ID ?? "dodori-shopping-list-main";

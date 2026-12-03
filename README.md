# 같이 장보기

둘이 같이 쓰는 모바일 쇼핑 리스트. 리스트는 하나뿐이고, 사이트를 열면 바로 그 리스트가 나온다.
장소(카테고리) 안에 물건을 넣고, 체크하면 얼굴이 칠해진다. 한 사람이 바꾸면 다른 사람 화면에도 바로 반영된다.

제목·부제목은 [`src/lib/config.ts`](src/lib/config.ts)에서 바꾼다.

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4
- Firebase Cloud Firestore (실시간 동기화 내장), 무료 Spark 요금제로 충분
- Vercel 배포

## 바로 써 보기 (Firebase 없이)

```bash
npm install
npm run dev
```

http://localhost:3000 을 열면 바로 리스트가 나온다. 환경변수가 없으면 **데모 모드**로 동작한다.
데모 모드에서는 데이터가 이 브라우저(localStorage)에만 저장되지만, 같은 브라우저 탭 두 개 사이의 실시간 동기화는 그대로 확인할 수 있다.

디자인 시안 모음은 http://localhost:3000/designs 에 남겨 두었다.

---

## 1. Firebase 준비

1. https://console.firebase.google.com 에서 **프로젝트 추가**를 누른다. 이름은 아무거나, Google 애널리틱스는 꺼도 된다.
2. 왼쪽 메뉴 **빌드 → Firestore Database → 데이터베이스 만들기**.
   - 위치: `asia-northeast3 (서울)` 추천 (한 번 정하면 못 바꾼다)
   - **프로덕션 모드**로 시작한다 (처음엔 모두 막혀 있다가, 아래 규칙으로 필요한 것만 연다)
3. Firestore 화면의 **규칙** 탭을 열고, 이 저장소의 [`firestore.rules`](firestore.rules) 내용을 통째로 붙여 넣은 뒤 **게시**를 누른다.
4. 프로젝트 개요 옆 톱니바퀴 → **프로젝트 설정 → 일반 → 내 앱**에서 웹 아이콘(`</>`)을 눌러 웹 앱을 등록한다. Firebase Hosting은 체크하지 않는다.
5. 화면에 나온 `firebaseConfig`에서 네 값을 복사한다.
   - `apiKey` → `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `authDomain` → `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `projectId` → `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `appId` → `NEXT_PUBLIC_FIREBASE_APP_ID`
6. 프로젝트 폴더에 `.env.local`을 만들고 값을 넣는다.

   ```bash
   cp .env.example .env.local
   ```

7. `npm run dev`를 다시 시작하면 상단의 "데모 모드" 띠가 사라진다. 이제 Firestore에 저장된다.

`apiKey`는 이름과 달리 비밀 키가 아니다. 브라우저에 그대로 실려 가는 프로젝트 식별자이고, 무엇을 읽고 쓸 수 있는지는 규칙이 정한다.

### 보안 모델 (Firestore 규칙)

로그인이 없으므로 **사이트 주소를 아는 사람은 누구나 리스트를 보고 고칠 수 있다.** 주소는 둘만 알고 있자.

- 데이터 구조: `lists/{리스트ID}` 문서 아래에 `categories`(장소)와 `items`(물건) 하위 컬렉션.
- `lists` 컬렉션 **전체 목록 조회는 막혀 있다.** 리스트 ID를 정확히 알아야만 그 리스트를 읽을 수 있다.
- 리스트 ID는 영문·숫자·`-`·`_` 16~64자만 허용한다. 리스트 문서는 지울 수 없다.
- 장소·물건은 정해진 필드만 저장된다. 이름 길이(장소 1~60자, 물건 1~120자), `checked`는 참/거짓, `position`은 숫자인지 검사하고, 없는 리스트 아래에는 쓸 수 없다.
- 그 밖의 모든 경로는 읽기·쓰기 모두 막혀 있다.
- 이 앱이 쓰는 리스트 ID는 [`src/lib/config.ts`](src/lib/config.ts)의 `LIST_ID`(기본값 `dodori-shopping-list-main`)다. 처음 열 때 리스트가 없으면 자동으로 만든다.
  환경변수 `NEXT_PUBLIC_LIST_ID`에 다른 값을 넣으면 새 빈 리스트로 바뀐다. 기존 데이터는 Firestore에 그대로 남는다.
  남이 짐작하기 어렵게 하려면 기본값 대신 긴 무작위 값을 넣어 두자.
- 실시간 동기화는 Firestore의 `onSnapshot` 구독을 쓴다. 다른 기기에서 저장하면 바로 알림이 오고, 그때 다시 읽는다.
- 모든 페이지에 `noindex`가 걸려 있어 검색엔진에 잡히지 않는다.

#### 규칙을 로컬에서 시험하기 (선택)

Java가 있으면 Firestore 에뮬레이터로 실제 프로젝트를 건드리지 않고 시험할 수 있다.

```bash
npx firebase emulators:start --only firestore --project demo-wishlist
```

다른 터미널에서 에뮬레이터에 붙여 앱을 띄운다.

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=demo NEXT_PUBLIC_FIREBASE_PROJECT_ID=demo-wishlist NEXT_PUBLIC_FIREBASE_APP_ID=demo NEXT_PUBLIC_FIRESTORE_EMULATOR=127.0.0.1:8085 npx next dev
```

## 2. Vercel 배포

1. GitHub에 새 저장소(비공개 추천)를 만들고 이 폴더를 올린다.

   ```bash
   git init
   git add .
   git commit -m "같이 장보기"
   git branch -M main
   git remote add origin https://github.com/<내 아이디>/<저장소 이름>.git
   git push -u origin main
   ```

   `.env.local`은 `.gitignore`에 들어 있어서 올라가지 않는다.

2. https://vercel.com 에 GitHub 계정으로 로그인 → **Add New… → Project** → 방금 만든 저장소의 **Import**를 누른다.
3. Framework Preset은 **Next.js**로 자동으로 잡힌다. **Environment Variables**에 네 값을 넣는다(`.env.local` 내용을 통째로 붙여 넣어도 된다).
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
4. **Deploy**를 누른다. 1~2분 뒤 `https://<프로젝트>.vercel.app` 주소가 나온다.
5. 환경변수를 나중에 바꿨다면 **Deployments → 맨 위 배포 → Redeploy**를 눌러야 반영된다(`NEXT_PUBLIC_` 값은 빌드할 때 들어간다).
6. 이후에는 `git push`만 하면 자동으로 다시 배포된다.

## 3. 실시간 동기화 확인하기

1. 배포된 주소(또는 `.env.local`을 넣은 `npm run dev`)를 연다.
2. 같은 주소를 **다른 브라우저**(예: Chrome과 Safari, 또는 시크릿 창)에서도 연다. 휴대폰으로 열어도 된다.
3. 한쪽에서 장소를 추가하고, 물건을 넣고, 체크해 본다. 다른 쪽 화면이 새로고침 없이 바뀌면 성공이다.
4. 한쪽을 비행기 모드로 바꿨다가 다시 켜거나, 다른 앱에 갔다가 돌아오면 그 사이 바뀐 내용을 다시 읽어 온다.

Firebase 콘솔의 **Firestore Database → 데이터** 탭에서 `lists → dodori-shopping-list-main → items`를 열면 실제로 저장된 문서도 볼 수 있다.

## 기능

- 리스트 하나, 사이트 주소로 공유 (로그인 없음)
- 장소 추가·이름 바꾸기·삭제, 장소 접고 펴기(기기마다 기억), 장소별 진행도
- 물건 추가(하단 바에서 장소를 골라 넣기)·이름 바꾸기·삭제, 체크하면 아래로 내려감
- 산 물건 한 번에 지우기, 삭제 후 "되돌리기" 토스트
- 낙관적 업데이트: 누르는 즉시 화면이 바뀌고, 저장에 실패하면 서버 상태로 되돌린 뒤 알려 준다
- 홈 화면에 추가(PWA manifest + 아이콘), iOS safe-area, 입력창 16px 이상(확대 방지), 터치 영역 44px 이상

## 색 바꾸기

[`src/app/globals.css`](src/app/globals.css) 맨 위 `:root` 의 변수만 바꾸면 된다.
`--cat-1`~`--cat-4`가 장소 카드 색(차례대로 돌아가며 쓰임)이고, `--cat-N-ink`는 그 위의 글자색, `--face`는 체크된 얼굴 색이다.

## 그림 바꾸기

상단 캐릭터와 체크 얼굴은 [`src/components/deco.tsx`](src/components/deco.tsx)의 `CUSTOM_IMAGES`로 직접 그린 이미지로 바꿀 수 있다. `public/custom/`에 PNG를 넣고 경로를 적으면 되고, 비워 두면 기본 캐릭터가 나온다.

## 폴더 구조

```
firestore.rules            Firestore 보안 규칙 (콘솔에 붙여 넣기)
firebase.json              로컬 에뮬레이터 설정
src/lib/backend.ts         저장소 (Firestore / 데모)
src/lib/useList.ts         리스트 상태 + 낙관적 업데이트 + 되돌리기
src/lib/config.ts          제목·부제목·리스트 ID
src/app/page.tsx           첫 화면 = 리스트
src/components/ListScreen.tsx  리스트 화면
src/components/            얼굴 체크, 하단 추가 바, 시트, 토스트, 그림 요소
src/app/designs/           디자인 시안 모음
```

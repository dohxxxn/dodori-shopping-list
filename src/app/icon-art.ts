// 앱 아이콘: 노란 바탕 위 오리지널 마스코트(장바구니 봉투) 얼굴
export const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#FFC93C"/>
<path d="M36 36c0-17 11-17 11 0M53 36c0-17 11-17 11 0" fill="none" stroke="#2A1E17" stroke-width="5.5" stroke-linecap="round"/>
<rect x="19" y="34" width="62" height="50" rx="17" fill="#B5733F" stroke="#2A1E17" stroke-width="6"/>
<circle cx="39" cy="57" r="4" fill="#2A1E17"/><circle cx="61" cy="57" r="4" fill="#2A1E17"/>
<circle cx="31" cy="66" r="5" fill="#F6A3A3"/><circle cx="69" cy="66" r="5" fill="#F6A3A3"/>
<path d="M44 66q6 6 12 0" fill="none" stroke="#2A1E17" stroke-width="4" stroke-linecap="round"/>
</svg>`;

export const iconDataUrl = `data:image/svg+xml;base64,${Buffer.from(ICON_SVG).toString("base64")}`;

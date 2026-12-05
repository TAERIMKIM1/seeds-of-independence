# 기억의 씨앗

3분 동안 독립운동 퀴즈를 풀고 과일을 합쳐 수박을 만드는 한국어 웹 게임입니다.

- [게임 시작](https://seeds-of-independence.vercel.app/)
- [접속 QR](https://seeds-of-independence.vercel.app/api/qr)
- 공개 순위표는 닉네임, 점수, 정답 수, 등록 시각을 사용합니다. 동점이면 정답 수, 등록 순으로 집계합니다.

Vercel 프로젝트에 비공개 Blob 스토어를 연결하면 서버가 전체 순위를 저장합니다. 로컬에서는 `public/index.html`을 열어 플레이할 수 있으며 플레이 기록은 현재 브라우저에 저장됩니다.

과일 합체 순서: 대추 → 매실 → 감 → 사과 → 배 → 수박.

배경음은 외부 음원 없이 Web Audio로 재생하는 오리지널 전통 현악기풍 선율입니다.

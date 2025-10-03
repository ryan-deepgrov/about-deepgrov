# DeepGrov 웹사이트

DeepGrov 공식 웹사이트입니다. 모던하고 깔끔한 단일 페이지 디자인으로 제작되었습니다.

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
npm start
```

## ✏️ 회사 정보 수정하기

모든 회사 정보는 `config/company.ts` 파일에서 관리됩니다. 이 파일을 수정하여 웹사이트의 모든 내용을 변경할 수 있습니다.

### 수정 가능한 항목:

1. **기본 정보**
   - 회사명
   - 태그라인
   - 설명

2. **Hero 섹션**
   - 메인 타이틀
   - 서브타이틀
   - 설명
   - CTA 버튼 텍스트

3. **About 섹션**
   - 회사 소개 내용
   - 미션 & 비전

4. **Contact 섹션**
   - 이메일
   - 전화번호
   - 주소
   - 소셜 미디어 링크

5. **Footer**
   - 저작권 정보
   - 링크

## 🛠 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Deployment**: Vercel (권장)

## 🖼️ 미디어 파일 추가하기

웹사이트는 다음 미디어 파일들을 사용할 수 있도록 설계되었습니다:

### Hero 섹션
- 배경 비디오 또는 이미지: `public/videos/hero-bg.mp4` 또는 `public/images/hero-bg.jpg`

### About 섹션
- 메인 이미지: `public/images/about-1.jpg`
- 추가 이미지들: `public/images/about-2.jpg`, `about-3.jpg`, `about-4.jpg`

### Showcase 섹션
- 프로젝트 이미지들: `public/images/showcase-1.jpg`, `showcase-2.jpg`, `showcase-3.jpg`

**미디어 파일 추가 방법:**
1. `public/images/` 또는 `public/videos/` 폴더 생성
2. 이미지나 비디오 파일을 해당 폴더에 추가
3. `config/company.ts`에서 경로 확인
4. 컴포넌트의 주석 처리된 `Image`나 `video` 태그 활성화

## 📁 프로젝트 구조

```
website/
├── app/                # Next.js App Router
│   ├── layout.tsx      # 레이아웃
│   ├── page.tsx        # 메인 페이지
│   └── globals.css     # 글로벌 스타일
├── components/         # React 컴포넌트
│   ├── Hero.tsx        # 히어로 섹션
│   ├── About.tsx       # 회사 소개 섹션
│   ├── Contact.tsx     # 연락처 섹션
│   └── Footer.tsx      # 푸터
├── config/            
│   └── company.ts      # 회사 정보 설정 (여기서 수정!)
└── public/             # 정적 파일
```

## 🎨 디자인 특징

- 모던한 그라데이션 효과
- 부드러운 애니메이션
- 반응형 디자인 (모바일 최적화)
- Glass morphism 효과
- 다크 테마

## 📝 라이선스

© 2025 DeepGrov. All rights reserved.


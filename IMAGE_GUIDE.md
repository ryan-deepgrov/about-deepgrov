# 🖼️ 이미지 추가 가이드

## 📁 이미지 파일 위치

모든 이미지는 `public/images/` 폴더에 넣으면 됩니다.

```
website/
└── public/
    ├── images/
    │   ├── about-vision.jpg      ← About 섹션 - Vision 이미지
    │   ├── about-story.jpg       ← About 섹션 - Story 이미지
    │   ├── about-mission.jpg     ← About 섹션 - Mission 배경 이미지
    │   ├── frontia-hero.jpg      ← Frontia 제품 메인 이미지
    │   ├── frontia-1.jpg         ← Frontia 스크린샷 1
    │   ├── frontia-2.jpg         ← Frontia 스크린샷 2
    │   └── frontia-3.jpg         ← Frontia 스크린샷 3
    └── videos/
        ├── hero-bg.mp4           ← Hero 섹션 배경 비디오 (선택)
        └── frontia-demo.mp4      ← Frontia 데모 비디오 (선택)
```

## 🎯 각 섹션별 이미지 설명

### 1. Hero 섹션 (선택)
- **파일명**: `public/videos/hero-bg.mp4` 또는 `public/images/hero-bg.jpg`
- **용도**: 메인 페이지 배경
- **권장 사이즈**: 1920x1080 이상
- **설명**: 회사를 대표하는 역동적인 이미지나 비디오

### 2. About 섹션
#### Vision 이미지
- **파일명**: `public/images/about-vision.jpg`
- **용도**: 비전 텍스트 옆에 표시
- **권장 사이즈**: 1200x900
- **설명**: 미래지향적이고 희망찬 이미지 (예: 팀, 기술, 혁신)

#### Story 이미지
- **파일명**: `public/images/about-story.jpg`
- **용도**: 스토리 텍스트 옆에 표시
- **권장 사이즈**: 1200x900
- **설명**: 회사의 시작, 팀워크, 열정을 보여주는 이미지

#### Mission 배경 이미지
- **파일명**: `public/images/about-mission.jpg`
- **용도**: Mission 텍스트의 배경 (전체 너비)
- **권장 사이즈**: 1920x1080 이상
- **설명**: 임팩트 있는 대형 이미지 (제품, 사무실, 팀 등)

### 3. Product (Frontia) 섹션
#### 메인 이미지
- **파일명**: `public/images/frontia-hero.jpg`
- **용도**: Frontia 제품 소개 메인 비주얼
- **권장 사이즈**: 1920x1080
- **설명**: Frontia의 메인 화면이나 핵심 기능을 보여주는 이미지

#### 스크린샷 (선택)
- **파일명**: `frontia-1.jpg`, `frontia-2.jpg`, `frontia-3.jpg`
- **용도**: 추가 제품 화면 (현재는 미사용, 나중에 갤러리 추가 가능)
- **권장 사이즈**: 1200x800

## 🚀 이미지 추가 후 활성화 방법

이미지 파일을 추가한 후, 해당 컴포넌트 파일에서 주석을 해제하세요:

### About.tsx
```tsx
{/* 주석 제거 전 */}
{/* <Image 
  src={companyInfo.about.images[0]} 
  alt="Vision"
  fill
  className="object-cover"
/> */}

{/* 주석 제거 후 */}
<Image 
  src={companyInfo.about.images[0]} 
  alt="Vision"
  fill
  className="object-cover"
/>
```

그리고 파일 상단에 Image import 추가:
```tsx
import Image from 'next/image'
```

### Product.tsx
동일한 방식으로 주석을 제거하고 Image를 import하세요.

## 📸 이미지 권장 사항

1. **포맷**: JPG (사진), PNG (로고/일러스트)
2. **용량**: 각 이미지 500KB 이하 (웹 최적화)
3. **해상도**: Retina 디스플레이 대응 (2x)
4. **비율**: 
   - 사이드 이미지: 4:3 (1200x900)
   - 전체 너비: 16:9 (1920x1080)
   - 정사각형: 1:1 (1000x1000)

## 🎨 placeholder 색상 의미

현재 표시되는 그라데이션 색상:
- **보라-블루**: Vision (미래지향적)
- **회색**: Story (안정감)
- **다크**: Mission (프로페셔널)

실제 이미지로 교체하면 이 placeholder가 대체됩니다!


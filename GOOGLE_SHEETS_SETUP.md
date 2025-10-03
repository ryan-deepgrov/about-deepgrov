# 구글 시트 연동 설정 가이드

Waiting List 이메일을 구글 시트에 자동으로 저장하는 기능 설정 방법입니다.

## 1️⃣ 구글 시트 생성

1. [Google Sheets](https://sheets.google.com)에 접속
2. 새 스프레드시트 만들기
3. 첫 번째 행에 다음 헤더 추가:
   - **A1**: `Email`
   - **B1**: `Timestamp`
   - **C1**: `Status`

## 2️⃣ Google Cloud 프로젝트 설정

### 1. 프로젝트 생성
1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. 새 프로젝트 만들기 (또는 기존 프로젝트 사용)

### 2. Google Sheets API 활성화
1. 좌측 메뉴 → **API 및 서비스** → **라이브러리**
2. "Google Sheets API" 검색
3. **사용** 버튼 클릭

### 3. 서비스 계정 생성
1. 좌측 메뉴 → **API 및 서비스** → **사용자 인증 정보**
2. **사용자 인증 정보 만들기** → **서비스 계정**
3. 서비스 계정 이름 입력 (예: "waitlist-service")
4. **만들고 계속하기** → **완료**

### 4. JSON 키 파일 다운로드
1. 생성된 서비스 계정 클릭
2. **키** 탭으로 이동
3. **키 추가** → **새 키 만들기** → **JSON** 선택
4. JSON 파일이 자동으로 다운로드됩니다

## 3️⃣ 구글 시트 권한 설정

1. 다운로드한 JSON 파일을 열어서 `client_email` 값 복사
   - 예: `waitlist-service@project-id.iam.gserviceaccount.com`
2. 구글 시트로 돌아가기
3. 우측 상단 **공유** 버튼 클릭
4. 복사한 이메일 주소 입력
5. 권한을 **편집자**로 설정
6. **완료**

## 4️⃣ 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용을 입력하세요:

```bash
# 서비스 계정 이메일 (JSON 파일의 client_email)
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project-id.iam.gserviceaccount.com

# Private Key (JSON 파일의 private_key 값 전체를 복사)
# 주의: 따옴표를 포함해서 복사하세요
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"

# 구글 시트 ID (스프레드시트 URL에서 추출)
# https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit
GOOGLE_SHEET_ID=YOUR_SHEET_ID
```

### 환경 변수 값 찾는 방법:

#### `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- JSON 파일의 `client_email` 값

#### `GOOGLE_PRIVATE_KEY`
- JSON 파일의 `private_key` 값 전체
- **중요**: 따옴표 포함해서 복사!

#### `GOOGLE_SHEET_ID`
- 구글 시트 URL에서 추출:
- `https://docs.google.com/spreadsheets/d/1AbC2DeF3GhI4JkL5MnO6PqR7StU8VwX/edit`
- 이 경우 `1AbC2DeF3GhI4JkL5MnO6PqR7StU8VwX`가 SHEET ID입니다

## 5️⃣ 개발 서버 재시작

환경 변수를 추가한 후 개발 서버를 재시작하세요:

```bash
# 서버 중지 (Ctrl + C)
# 서버 재시작
npm run dev
```

## ✅ 테스트

1. 웹사이트의 Waiting List 섹션으로 이동
2. 이메일 주소 입력 후 제출
3. 구글 시트에 자동으로 추가되는지 확인

## 🔒 보안 주의사항

- `.env.local` 파일은 **절대** Git에 커밋하지 마세요
- Private Key는 **절대** 공개하지 마세요
- 프로덕션 환경에서는 환경 변수를 안전하게 관리하세요 (Vercel, Netlify 등의 환경 변수 설정 사용)

## 📊 구글 시트 컬럼 설명

- **Email**: 사용자가 입력한 이메일 주소
- **Timestamp**: 등록한 시간 (한국 시간)
- **Status**: 상태 (기본값: "Pending")

---

문제가 발생하면 터미널의 에러 메시지를 확인하세요!


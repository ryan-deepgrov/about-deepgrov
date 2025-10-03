import { NextResponse } from 'next/server'
import { GoogleSpreadsheet } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    // 이메일 유효성 검사
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // 구글 시트 설정
    const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
    const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n')
    const GOOGLE_SHEET_ID = process.env.GOOGLE_SHEET_ID

    // 환경 변수 확인
    if (!GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) {
      console.error('Missing Google Sheets credentials')
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }

    // JWT 인증 설정
    const serviceAccountAuth = new JWT({
      email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: GOOGLE_PRIVATE_KEY,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })

    // 구글 시트 문서 로드
    const doc = new GoogleSpreadsheet(GOOGLE_SHEET_ID, serviceAccountAuth)
    await doc.loadInfo()

    // 첫 번째 시트 가져오기 (또는 특정 시트 이름으로 선택)
    const sheet = doc.sheetsByIndex[0]

    // 현재 시간 (한국 시간)
    const timestamp = new Date().toLocaleString('ko-KR', {
      timeZone: 'Asia/Seoul',
    })

    // 시트에 행 추가
    await sheet.addRow({
      Email: email,
      Timestamp: timestamp,
      Status: 'Pending',
    })

    console.log('Successfully added to Google Sheets:', email)

    // 성공 응답
    return NextResponse.json(
      { message: 'Successfully added to waitlist' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Waitlist error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}


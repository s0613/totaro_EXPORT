import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { company, person, email, phone, interest, message } = body

    // Gmail SMTP transporter 설정
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER, // totaro@totaro.co.kr
        pass: process.env.GMAIL_APP_PASSWORD, // Gmail 앱 비밀번호
      },
    })

    // 이메일 내용 구성
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: 'totaro@totaro.co.kr', // 수신 이메일
      subject: `[TOTARO 상담 신청] ${company} - ${person}`,
      html: `
        <h2>새로운 상담 신청이 접수되었습니다</h2>
        <hr />
        <p><strong>회사명:</strong> ${company}</p>
        <p><strong>담당자명:</strong> ${person}</p>
        <p><strong>이메일:</strong> ${email}</p>
        <p><strong>연락처:</strong> ${phone}</p>
        <p><strong>관심 서비스:</strong> ${interest || '선택 안함'}</p>
        <hr />
        <p><strong>메시지:</strong></p>
        <p>${message || '없음'}</p>
        <hr />
        <p style="color: #666; font-size: 12px;">
          이 메일은 TOTARO 웹사이트 상담 신청 폼에서 자동 발송되었습니다.
        </p>
      `,
      replyTo: email, // 답장 시 고객 이메일로 전송
    }

    // 이메일 전송
    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      { message: '상담 신청이 성공적으로 접수되었습니다.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Email sending error:', error)
    return NextResponse.json(
      { error: '이메일 전송에 실패했습니다. 잠시 후 다시 시도해주세요.' },
      { status: 500 }
    )
  }
}

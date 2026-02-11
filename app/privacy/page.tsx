import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "개인정보처리방침 | TOTARO",
  description: "TOTARO의 개인정보 처리방침입니다. 고객의 개인정보 보호를 최우선으로 하는 정책을 확인하세요.",
  alternates: {
    canonical: "https://totaro.co.kr/privacy",
  },
  openGraph: {
    title: "개인정보처리방침 | TOTARO",
    description: "TOTARO의 개인정보 처리방침입니다.",
    url: "https://totaro.co.kr/privacy",
    type: "website",
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function PrivacyPage() {
  const privacyJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "개인정보처리방침",
    "description": "TOTARO의 개인정보 처리방침입니다.",
    "url": "https://totaro.co.kr/privacy",
    "datePublished": "2025-11-06",
    "dateModified": "2025-11-06",
    "publisher": {
      "@type": "Organization",
      "name": "TOTARO",
      "url": "https://totaro.co.kr"
    },
    "isPartOf": {
      "@type": "WebSite",
      "name": "TOTARO",
      "url": "https://totaro.co.kr"
    },
    "inLanguage": "ko-KR"
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Privacy Policy JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyJsonLd) }}
      />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">개인정보처리방침</h1>
              <p className="text-sm text-muted-foreground">최종 수정일: 2025년 11월 6일</p>
            </div>

            <div className="prose prose-slate max-w-none space-y-8">
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">1. 개인정보의 수집 및 이용 목적</h2>
                <p className="text-foreground leading-relaxed">
                  TOTARO(이하 "회사")는 다음의 목적을 위하여 개인정보를 처리합니다. 처리한 개인정보는 다음의 목적 이외의 용도로는 사용되지 않으며, 이용 목적이 변경될 시에는 사전 동의를 구할 예정입니다.
                </p>
                <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                  <li>서비스 제공 및 계약 이행</li>
                  <li>회원 관리 및 본인 확인</li>
                  <li>서비스 개선 및 신규 서비스 개발</li>
                  <li>마케팅 및 광고 활용</li>
                  <li>고객 문의 및 상담 응대</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">2. 수집하는 개인정보 항목</h2>
                <p className="text-foreground leading-relaxed">
                  회사는 서비스 제공을 위해 다음과 같은 개인정보를 수집합니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                  <li><strong>필수항목:</strong> 회사명, 담당자명, 이메일, 연락처</li>
                  <li><strong>선택항목:</strong> 관심 서비스, 예상 시작일, 문의 내용</li>
                  <li><strong>자동 수집:</strong> IP 주소, 쿠키, 접속 로그, 서비스 이용 기록</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">3. 개인정보의 보유 및 이용 기간</h2>
                <p className="text-foreground leading-relaxed">
                  회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
                </p>
                <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                  <li><strong>상담 문의:</strong> 상담 완료 후 1년</li>
                  <li><strong>서비스 이용 기록:</strong> 계약 종료 후 3년</li>
                  <li><strong>계약·청약철회 등 기록:</strong> 5년 (전자상거래법)</li>
                  <li><strong>대금결제 및 재화 공급 기록:</strong> 5년 (전자상거래법)</li>
                  <li><strong>소비자 불만·분쟁처리 기록:</strong> 3년 (전자상거래법)</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">4. 개인정보의 제3자 제공</h2>
                <p className="text-foreground leading-relaxed">
                  회사는 원칙적으로 정보주체의 개인정보를 수집·이용 목적으로 명시한 범위 내에서 처리하며, 다음의 경우를 제외하고는 정보주체의 사전 동의 없이 본래의 목적 범위를 초과하여 처리하거나 제3자에게 제공하지 않습니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                  <li>정보주체로부터 별도의 동의를 받은 경우</li>
                  <li>법률에 특별한 규정이 있는 경우</li>
                  <li>정보주체 또는 법정대리인이 의사표시를 할 수 없는 상태에 있거나 주소불명 등으로 사전 동의를 받을 수 없는 경우로서 명백히 정보주체 또는 제3자의 급박한 생명, 신체, 재산의 이익을 위하여 필요하다고 인정되는 경우</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">5. 개인정보처리의 위탁</h2>
                <p className="text-foreground leading-relaxed">
                  회사는 원활한 서비스 제공을 위해 개인정보 처리 업무를 외부에 위탁할 수 있으며, 관련 법령에 따라 위탁 계약 시 개인정보가 안전하게 관리될 수 있도록 필요한 사항을 규정합니다.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">6. 정보주체의 권리·의무 및 행사 방법</h2>
                <p className="text-foreground leading-relaxed">
                  정보주체는 다음과 같은 권리를 행사할 수 있습니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                  <li>개인정보 열람 요구</li>
                  <li>개인정보 오류 등이 있을 경우 정정 요구</li>
                  <li>개인정보 삭제 요구</li>
                  <li>개인정보 처리 정지 요구</li>
                </ul>
                <p className="text-foreground leading-relaxed mt-4">
                  위 권리 행사는 서면, 이메일(contact@totaro.co.kr) 등을 통하여 하실 수 있으며, 회사는 이에 대해 지체 없이 조치하겠습니다.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">7. 개인정보의 파기</h2>
                <p className="text-foreground leading-relaxed">
                  회사는 개인정보 보유 기간의 경과, 처리 목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체 없이 해당 개인정보를 파기합니다.
                </p>
                <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                  <li><strong>파기절차:</strong> 불필요한 개인정보는 내부 방침에 따라 파기</li>
                  <li><strong>파기방법:</strong> 전자적 파일은 복구 불가능한 방법으로 영구 삭제, 종이 문서는 분쇄 또는 소각</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">8. 개인정보 보호책임자</h2>
                <p className="text-foreground leading-relaxed">
                  회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만 처리 및 피해구제를 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
                </p>
                <div className="bg-muted/30 p-6 rounded-lg space-y-2 mt-4">
                  <p className="text-foreground"><strong>개인정보 보호책임자</strong></p>
                  <p className="text-foreground">이메일: contact@totaro.co.kr</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">9. 개인정보 처리방침의 변경</h2>
                <p className="text-foreground leading-relaxed">
                  이 개인정보 처리방침은 2025년 11월 6일부터 적용되며, 법령 및 방침에 따른 변경내용의 추가, 삭제 및 정정이 있는 경우에는 변경사항의 시행 7일 전부터 공지사항을 통하여 고지할 것입니다.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

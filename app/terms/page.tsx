import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "이용약관 | TOTARO",
  description: "TOTARO 서비스 이용약관입니다. 서비스 이용 전 약관을 확인하세요.",
  alternates: {
    canonical: "https://totaro.co.kr/terms",
  },
  openGraph: {
    title: "이용약관 | TOTARO",
    description: "TOTARO 서비스 이용약관입니다.",
    url: "https://totaro.co.kr/terms",
    type: "website",
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">서비스 이용약관</h1>
              <p className="text-sm text-muted-foreground">최종 수정일: 2025년 11월 6일</p>
              
              {/* 사업자 정보 박스 */}
              <div className="bg-muted/30 border border-border rounded-lg p-6 mt-6">
                <h3 className="text-lg font-bold text-foreground mb-4">사업자 정보</h3>
                <div className="space-y-2 text-sm text-foreground">
                  <p><strong>상호명:</strong> 주식회사 토타로 인터내셔널</p>
                  <p><strong>대표이사:</strong> 윤태준</p>
                  <p><strong>사업자등록번호:</strong> 655-88-03391</p>
                  <p><strong>주소:</strong> 인천광역시 연수구 컨벤시아대로 81, 5층 509호-제이 528호 (송도동, 드림시티)</p>
                  <p><strong>연락처:</strong> 010-9427-2659</p>
                  <p><strong>이메일:</strong> totaro@totaro.co.kr</p>
                </div>
              </div>
            </div>

            <div className="prose prose-slate max-w-none space-y-8">
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제1조 (목적)</h2>
                <p className="text-foreground leading-relaxed">
                  본 약관은 TOTARO(이하 "회사")가 제공하는 AEO·GEO·SEO 기반 AI 최적화 웹사이트 제작 및 운영 구독 서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제2조 (용어의 정의)</h2>
                <p className="text-foreground leading-relaxed">
                  본 약관에서 사용하는 용어의 정의는 다음과 같습니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                  <li><strong>"서비스"</strong>란 회사가 제공하는 AEO·GEO·SEO 최적화 웹사이트 제작, 콘텐츠 제작, 운영 대행 등을 포함한 모든 서비스를 의미합니다.</li>
                  <li><strong>"이용자"</strong>란 본 약관에 따라 회사가 제공하는 서비스를 이용하는 개인 또는 법인을 의미합니다.</li>
                  <li><strong>"구독"</strong>이란 이용자가 월 단위로 서비스 이용 계약을 체결하고 요금을 납부하는 것을 의미합니다.</li>
                  <li><strong>"콘텐츠"</strong>란 서비스를 통해 제공되는 웹사이트, 게시물, 이미지, 영상, 텍스트 등의 모든 형태의 정보를 의미합니다.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제3조 (약관의 효력 및 변경)</h2>
                <ol className="list-decimal list-inside space-y-3 text-foreground ml-4">
                  <li>본 약관은 서비스를 이용하고자 하는 모든 이용자에 대하여 그 효력을 발생합니다.</li>
                  <li>회사는 필요한 경우 관련 법령을 위배하지 않는 범위 내에서 본 약관을 변경할 수 있으며, 약관이 변경되는 경우 변경사항을 시행일자 7일 전부터 서비스 내 공지사항을 통해 공지합니다.</li>
                  <li>이용자가 변경된 약관의 효력 발생일 이후에도 서비스를 계속 이용하는 경우 변경된 약관에 동의한 것으로 간주됩니다.</li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제4조 (서비스의 제공 및 변경)</h2>
                <ol className="list-decimal list-inside space-y-3 text-foreground ml-4">
                  <li>회사는 다음과 같은 서비스를 제공합니다:
                    <ul className="list-disc list-inside space-y-1 ml-6 mt-2">
                      <li>AEO·GEO·SEO 최적화 웹사이트 제작</li>
                      <li>월 30건 이상의 콘텐츠 제작 및 게시</li>
                      <li>웹사이트 운영 및 유지보수</li>
                      <li>월간 성과 리포트 제공</li>
                      <li>기타 회사가 정하는 서비스</li>
                    </ul>
                  </li>
                  <li>회사는 서비스의 내용을 기술적 사양의 변경 등의 이유로 변경할 수 있으며, 변경 전 해당 내용을 공지합니다.</li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제5조 (서비스 이용계약의 성립)</h2>
                <ol className="list-decimal list-inside space-y-3 text-foreground ml-4">
                  <li>서비스 이용계약은 이용자가 서비스 신청서를 작성하고 회사가 이를 승낙함으로써 성립합니다.</li>
                  <li>회사는 다음 각 호에 해당하는 경우 서비스 제공을 거부할 수 있습니다:
                    <ul className="list-disc list-inside space-y-1 ml-6 mt-2">
                      <li>허위 정보를 기재한 경우</li>
                      <li>관련 법령을 위반하거나 사회 질서 및 미풍양속을 저해하는 목적으로 신청한 경우</li>
                      <li>기타 회사가 정한 이용 요건을 충족하지 못한 경우</li>
                    </ul>
                  </li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제6조 (구독료 및 결제)</h2>
                <ol className="list-decimal list-inside space-y-3 text-foreground ml-4">
                  <li>서비스 이용료는 회사가 정한 요금표에 따르며, 웹사이트를 통해 공지합니다.</li>
                  <li>구독료는 매월 선불로 납부하며, 결제 수단은 계좌이체, 신용카드 등 회사가 정한 방법에 따릅니다.</li>
                  <li>이용자가 정당한 사유 없이 구독료를 기한 내에 납부하지 않을 경우, 회사는 서비스 제공을 중지할 수 있습니다.</li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제7조 (계약 기간 및 해지)</h2>
                <ol className="list-decimal list-inside space-y-3 text-foreground ml-4">
                  <li>서비스 이용 계약의 최소 기간은 3개월이며, 이후 월 단위로 자동 갱신됩니다.</li>
                  <li>이용자는 해지를 원하는 경우 30일 전까지 회사에 서면 또는 이메일로 통지해야 합니다.</li>
                  <li>회사는 다음 각 호의 사유가 발생한 경우 계약을 해지할 수 있습니다:
                    <ul className="list-disc list-inside space-y-1 ml-6 mt-2">
                      <li>이용자가 본 약관을 위반한 경우</li>
                      <li>구독료를 2회 이상 연속으로 납부하지 않은 경우</li>
                      <li>기타 이용자의 귀책사유로 서비스 제공이 곤란한 경우</li>
                    </ul>
                  </li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제8조 (환불 정책)</h2>
                <ol className="list-decimal list-inside space-y-3 text-foreground ml-4">
                  <li>서비스 개시 전 계약을 해지하는 경우, 납부한 금액의 전액을 환불합니다.</li>
                  <li>서비스 개시 후 이용자의 사유로 계약을 해지하는 경우, 이미 제공된 서비스에 대한 비용을 공제한 후 잔액을 환불합니다.</li>
                  <li>회사의 귀책사유로 서비스를 제공하지 못한 경우, 전액 환불합니다.</li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제9조 (지적재산권)</h2>
                <ol className="list-decimal list-inside space-y-3 text-foreground ml-4">
                  <li>서비스를 통해 제작된 웹사이트 및 콘텐츠의 저작권은 이용자에게 귀속됩니다.</li>
                  <li>회사가 보유한 서비스 플랫폼, 도구, 프로세스 등의 지적재산권은 회사에 귀속됩니다.</li>
                  <li>이용자는 회사의 사전 승인 없이 서비스를 통해 얻은 정보를 상업적 목적으로 복제, 배포, 전송할 수 없습니다.</li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제10조 (면책사항)</h2>
                <ol className="list-decimal list-inside space-y-3 text-foreground ml-4">
                  <li>회사는 천재지변, 전쟁, 기간통신사업자의 서비스 중지 등 불가항력으로 인해 서비스를 제공할 수 없는 경우 책임이 면제됩니다.</li>
                  <li>회사는 이용자의 귀책사유로 인한 서비스 이용 장애에 대하여 책임을 지지 않습니다.</li>
                  <li>회사는 이용자가 서비스를 이용하여 얻은 정보 또는 자료의 신뢰도, 정확성에 대해 보증하지 않으며, 이로 인해 발생한 손해에 대해 책임을 지지 않습니다.</li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">제11조 (분쟁 해결)</h2>
                <ol className="list-decimal list-inside space-y-3 text-foreground ml-4">
                  <li>본 약관과 관련하여 분쟁이 발생한 경우, 회사와 이용자는 상호 협의하여 해결하도록 노력합니다.</li>
                  <li>협의가 이루어지지 않을 경우, 관할 법원은 회사의 본점 소재지를 관할하는 법원으로 합니다.</li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">부칙</h2>
                <p className="text-foreground leading-relaxed">
                  본 약관은 2025년 11월 6일부터 시행됩니다.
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

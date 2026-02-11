import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "편집 가이드라인 & 정보 검증 정책 | TOTARO",
  description: "TOTARO의 콘텐츠 편집 가이드라인 및 정보 검증 정책입니다. 신뢰할 수 있는 정보 제공을 위한 정책을 확인하세요.",
  alternates: {
    canonical: "https://totaro.co.kr/editorial",
  },
  openGraph: {
    title: "편집 가이드라인 & 정보 검증 정책 | TOTARO",
    description: "TOTARO의 콘텐츠 편집 가이드라인 및 정보 검증 정책입니다.",
    url: "https://totaro.co.kr/editorial",
    type: "website",
  },
}

export default function EditorialPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">편집 가이드라인 & 정보 검증 정책</h1>
              <p className="text-sm text-muted-foreground">최종 수정일: 2025년 11월 6일</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                TOTARO는 정확하고 신뢰할 수 있는 정보를 제공하기 위해 엄격한 편집 가이드라인과 정보 검증 정책을 운영합니다.
              </p>
            </div>

            <div className="prose prose-slate max-w-none space-y-8">
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">1. 편집 원칙</h2>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">1.1 정확성 (Accuracy)</h3>
                  <p className="text-foreground leading-relaxed">
                    모든 콘텐츠는 사실에 기반하여 작성되며, 주장이나 통계는 신뢰할 수 있는 출처를 통해 검증됩니다.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>모든 기술적 주장은 공식 문서나 검증된 소스를 참조합니다</li>
                    <li>통계 데이터는 출처와 날짜를 명시합니다</li>
                    <li>불확실한 정보는 명확히 표시하고 추가 검증을 거칩니다</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mt-6">1.2 투명성 (Transparency)</h3>
                  <p className="text-foreground leading-relaxed">
                    콘텐츠의 작성자, 게시일, 수정일을 명확히 표시하여 독자가 정보의 최신성을 판단할 수 있도록 합니다.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>모든 페이지에 게시일과 최종 수정일을 표시합니다</li>
                    <li>주요 업데이트 내역을 기록합니다</li>
                    <li>외부 출처는 명확히 링크로 표시합니다</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mt-6">1.3 전문성 (Expertise)</h3>
                  <p className="text-foreground leading-relaxed">
                    콘텐츠는 해당 분야의 전문 지식을 보유한 팀원이 작성하거나 검토합니다.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>기술 콘텐츠: 5년 이상 경력의 개발자가 검토</li>
                    <li>마케팅 콘텐츠: AI 마케팅 전문가가 검토</li>
                    <li>법률/규정 관련: 전문가 자문을 받습니다</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">2. 정보 검증 프로세스</h2>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">2.1 1차 검증: 작성 단계</h3>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>공식 문서, 학술 자료, 신뢰할 수 있는 미디어 출처 확인</li>
                    <li>최소 2개 이상의 독립적인 출처에서 정보 교차 검증</li>
                    <li>최신 정보인지 날짜 확인 (6개월 이내 권장)</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mt-6">2.2 2차 검증: 검토 단계</h3>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>다른 팀원의 peer review 수행</li>
                    <li>기술적 정확성 재확인</li>
                    <li>링크 및 참조 유효성 검사</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mt-6">2.3 지속적 검증</h3>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>최소 분기별 1회 콘텐츠 검토 및 업데이트</li>
                    <li>기술 변경사항이나 중요 업데이트 발생 시 즉시 반영</li>
                    <li>독자 피드백 수렴 및 오류 수정</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">3. 출처 표기 기준</h2>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">3.1 신뢰할 수 있는 출처</h3>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li><strong>공식 문서:</strong> Next.js, React, TypeScript 등 공식 문서</li>
                    <li><strong>학술 자료:</strong> 논문, 연구 보고서, 컨퍼런스 발표</li>
                    <li><strong>업계 표준:</strong> W3C, WHATWG, Schema.org 등</li>
                    <li><strong>검증된 미디어:</strong> 주요 기술 미디어 (TechCrunch, Verge 등)</li>
                    <li><strong>공개 데이터:</strong> Google Analytics, Search Console 공식 데이터</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mt-6">3.2 출처 표기 방법</h3>
                  <p className="text-foreground leading-relaxed">
                    모든 외부 출처는 다음과 같이 표기합니다:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>직접 링크: 해당 문장이나 단락에 하이퍼링크 추가</li>
                    <li>참고 자료: 섹션 하단에 "참고 자료" 목록 표시</li>
                    <li>인용: 큰따옴표와 함께 출처 명시</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">4. 콘텐츠 업데이트 정책</h2>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">4.1 정기 업데이트</h3>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li><strong>기술 문서:</strong> 분기별 1회 이상 검토 및 업데이트</li>
                    <li><strong>가이드/튜토리얼:</strong> 반기별 1회 이상 검토</li>
                    <li><strong>정책 문서:</strong> 연 1회 이상 검토 또는 법률 변경 시 즉시</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mt-6">4.2 긴급 업데이트</h3>
                  <p className="text-foreground leading-relaxed">
                    다음의 경우 즉시 업데이트합니다:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>중대한 보안 이슈 발견</li>
                    <li>사실 오류 발견</li>
                    <li>더 이상 유효하지 않은 정보 (deprecated API 등)</li>
                    <li>법률 또는 규정 변경</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">5. 편집팀 구성</h2>
                <div className="space-y-3">
                  <p className="text-foreground leading-relaxed">
                    TOTARO의 콘텐츠는 다음 팀원들이 작성 및 검토합니다:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li><strong>윤태준 (CEO & Lead Developer):</strong> 기술 콘텐츠 총괄, Next.js/React 전문</li>
                    <li><strong>송승주 (Full Stack Developer):</strong> 백엔드 및 아키텍처 콘텐츠</li>
                    <li><strong>최준빈 (Frontend Developer):</strong> UI/UX 및 프론트엔드 콘텐츠</li>
                    <li><strong>박상준 (AI & Marketing Specialist):</strong> AI 마케팅 및 GEO/AEO 콘텐츠</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">6. 오류 신고 및 수정 절차</h2>
                <div className="space-y-3">
                  <p className="text-foreground leading-relaxed">
                    콘텐츠에서 오류를 발견하셨다면 다음 방법으로 신고해 주세요:
                  </p>
                  <div className="bg-muted/30 p-6 rounded-lg space-y-2 mt-4">
                    <p className="text-foreground"><strong>오류 신고 연락처</strong></p>
                    <p className="text-foreground">이메일: contact@totaro.co.kr</p>
                    <p className="text-foreground text-sm">제목: [콘텐츠 오류 신고] 페이지명 또는 제목</p>
                  </div>
                  <p className="text-foreground leading-relaxed mt-4">
                    신고된 오류는 다음과 같이 처리됩니다:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li><strong>중대한 오류:</strong> 24시간 이내 확인 및 수정</li>
                    <li><strong>일반 오류:</strong> 7일 이내 확인 및 수정</li>
                    <li><strong>개선 제안:</strong> 14일 이내 검토 및 반영 여부 회신</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">7. AI 생성 콘텐츠 정책</h2>
                <div className="space-y-3">
                  <p className="text-foreground leading-relaxed">
                    TOTARO는 AI 도구를 활용하되, 다음 원칙을 준수합니다:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>AI 생성 콘텐츠는 반드시 인간 전문가의 검토를 거칩니다</li>
                    <li>AI는 초안 작성이나 아이디어 생성에만 사용됩니다</li>
                    <li>최종 콘텐츠의 정확성과 품질은 사람이 책임집니다</li>
                    <li>AI 도구 사용 여부를 투명하게 공개합니다</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">8. 이해 충돌 방지</h2>
                <div className="space-y-3">
                  <p className="text-foreground leading-relaxed">
                    TOTARO는 독립적이고 공정한 정보 제공을 위해 다음을 준수합니다:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                    <li>광고 또는 후원 콘텐츠는 명확히 표시합니다</li>
                    <li>제품/서비스 추천은 실제 경험과 테스트를 기반으로 합니다</li>
                    <li>파트너사 관계가 있는 경우 이를 공개합니다</li>
                  </ul>
                </div>
              </section>
            </div>

            <div className="mt-12 p-6 bg-primary/5 rounded-lg border border-primary/20">
              <h3 className="text-lg font-semibold text-foreground mb-3">가이드라인 준수 약속</h3>
              <p className="text-foreground leading-relaxed">
                TOTARO는 위의 편집 가이드라인과 정보 검증 정책을 엄격히 준수하여, 독자들에게 정확하고 신뢰할 수 있는 정보를 제공할 것을 약속합니다.
                이 가이드라인은 지속적으로 개선되며, 업계 모범 사례와 독자 피드백을 반영하여 업데이트됩니다.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

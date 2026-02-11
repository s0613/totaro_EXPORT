"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Video, Clock, Mail } from "lucide-react"

interface MeetingOption {
  id: string
  title: string
  description: string
  duration: string
  type: "video" | "phone" | "in-person"
  icon: React.ReactNode
  calendarUrl: string
}

const meetingOptions: MeetingOption[] = [
  {
    id: "video-consultation",
    title: "화상 상담",
    description: "Google Meet을 통한 화상 상담",
    duration: "30분",
    type: "video",
    icon: <Video className="w-5 h-5" />,
    calendarUrl: "https://calendar.app.google/16kZAVCaso8h4Uwe8"
  }
]

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeTab, setActiveTab] = useState("email")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    alert("상담 신청이 접수되었습니다. 24시간 내 연락드리겠습니다.")
    setIsSubmitting(false)

    // Reset form
    e.currentTarget.reset()
  }

  const handleScheduleMeeting = (option: MeetingOption) => {
    // 구글 캘린더 링크로 새 창에서 열기
    window.open(option.calendarUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">상담 신청</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              지금 바로 TOTARO 팀과 시작하세요
            </h2>
            <p className="text-lg text-muted-foreground">원하는 방식으로 상담을 신청하세요.</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-lg grid-cols-2 h-16">
                <TabsTrigger value="email" className="flex items-center justify-center gap-3 text-base font-medium">
                  <Mail className="w-5 h-5" />
                  메일 상담 신청
                </TabsTrigger>
                <TabsTrigger value="meeting" className="flex items-center justify-center gap-3 text-base font-medium">
                  <Video className="w-5 h-5" />
                  화상 미팅 예약
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="email" className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="company">회사명 *</Label>
                <Input id="company" name="company" type="text" placeholder="예: ABC Manufacturing" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="person">담당자명 *</Label>
                <Input id="person" name="person" type="text" placeholder="홍길동" required />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email">이메일 *</Label>
                <Input id="email" name="email" type="email" placeholder="you@company.com" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">연락처 *</Label>
                <Input id="phone" name="phone" type="tel" placeholder="010-0000-0000" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="interest">관심 서비스</Label>
              <Select name="interest">
                <SelectTrigger id="interest">
                  <SelectValue placeholder="선택해주세요" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web">AEO·GEO·SEO 웹빌더</SelectItem>
                  <SelectItem value="content">AI 콘텐츠 스튜디오</SelectItem>
                  <SelectItem value="crm">바이어 발굴 & CRM</SelectItem>
                  <SelectItem value="all">전체 구독 (추천)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">메시지</Label>
              <Textarea id="message" name="message" rows={5} placeholder="제품/타깃국가/현 과제 등을 적어주세요." />
            </div>

                <div className="space-y-4">
                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "제출 중..." : "상담 신청하기"}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    제출 시 개인정보 처리방침에 동의한 것으로 간주됩니다.
                  </p>
                </div>
              </form>
            </TabsContent>

            <TabsContent value="meeting" className="space-y-6">
              <div className="text-center space-y-4 mb-8">
                <h3 className="text-2xl font-bold text-foreground">화상 미팅 예약</h3>
                <p className="text-muted-foreground">원하는 상담 방식을 선택하고 구글 캘린더에서 시간을 예약하세요.</p>
              </div>

              <div className="flex justify-center">
                <div className="w-full max-w-sm">
                {meetingOptions.map((option) => (
                  <Card 
                    key={option.id} 
                    className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105"
                  >
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 text-primary">
                        {option.icon}
                      </div>
                      <CardTitle className="text-xl">{option.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {option.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{option.duration}</span>
                      </div>
                      
                      <Button 
                        onClick={() => handleScheduleMeeting(option)}
                        className="w-full"
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        예약하기
                      </Button>
                    </CardContent>
                  </Card>
                ))}
                </div>
              </div>

              <div className="bg-muted/50 border border-border rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-primary/10 text-primary">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-sm">예약 안내</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• 예약 후 이메일로 확인 메일이 발송됩니다</li>
                      <li>• 화상 상담의 경우 Google Meet 링크가 제공됩니다</li>
                      <li>• 예약 변경이나 취소는 24시간 전까지 가능합니다</li>
                      <li>• 긴급한 문의사항은 전화로 연락주세요: 010-9427-2659</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="pt-8 border-t border-border space-y-4">
            <h3 className="text-lg font-bold text-foreground text-center">직접 문의</h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="font-medium">이메일:</span>
                <a href="mailto:totalointernational@gmail.com" className="text-primary hover:underline">
                  totalointernational@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">전화:</span>
                <a href="tel:01094272659" className="text-primary hover:underline">
                  010-9427-2659
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

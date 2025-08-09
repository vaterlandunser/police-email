'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Shield, Mail, Lock, UserPlus, Send } from 'lucide-react'
import Link from 'next/link'

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [isResetSent, setIsResetSent] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate login
    setTimeout(() => {
      window.location.href = '/dashboard'
    }, 1000)
  }

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!resetEmail) return
    
    // Simulate password reset
    setTimeout(() => {
      setIsResetSent(true)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Apple-style header */}
      <header className="glass-effect border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-semibold text-gray-900">경찰청 이메일 보안 분석 시스템</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-20">
        <div className="max-w-md mx-auto fade-in-up">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
              <Mail className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">보안 로그인</h1>
            <p className="text-gray-600">수사관 전용 시스템에 접속합니다</p>
          </div>

          <Card className="glass-effect border-white/20 shadow-xl">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl">시스템 접속</CardTitle>
              <CardDescription>
                본청 및 시/도 경찰청 수사관만 접속 가능합니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="login">로그인</TabsTrigger>
                  <TabsTrigger value="register">회원가입</TabsTrigger>
                </TabsList>
                
                <TabsContent value="login">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="username">아이디</Label>
                      <Input 
                        id="username" 
                        type="text" 
                        placeholder="수사관 아이디를 입력하세요"
                        className="h-12"
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">비밀번호</Label>
                      <Input 
                        id="password" 
                        type="password" 
                        placeholder="비밀번호를 입력하세요"
                        className="h-12"
                        required 
                      />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded" />
                        <span>로그인 상태 유지</span>
                      </label>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="link" className="text-blue-600 hover:underline p-0">
                            비밀번호 찾기
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>비밀번호 재설정</DialogTitle>
                            <DialogDescription>
                              등록된 이메일 주소로 비밀번호 재설정 링크를 보내드립니다.
                            </DialogDescription>
                          </DialogHeader>
                          {!isResetSent ? (
                            <form onSubmit={handlePasswordReset} className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="reset-email">이메일 주소</Label>
                                <Input
                                  id="reset-email"
                                  type="email"
                                  placeholder="등록된 이메일을 입력하세요"
                                  value={resetEmail}
                                  onChange={(e) => setResetEmail(e.target.value)}
                                  required
                                />
                              </div>
                              <Button type="submit" className="w-full">
                                <Send className="w-4 h-4 mr-2" />
                                재설정 링크 전송
                              </Button>
                            </form>
                          ) : (
                            <div className="text-center py-4">
                              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                                <Send className="h-6 w-6 text-green-600" />
                              </div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-2">전송 완료</h3>
                              <p className="text-gray-600 text-sm">
                                {resetEmail}로 비밀번호 재설정 링크를 전송했습니다.<br />
                                이메일을 확인해주세요.
                              </p>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>로그인 중...</span>
                        </div>
                      ) : (
                        <>
                          <Lock className="w-4 h-4 mr-2" />
                          보안 로그인
                        </>
                      )}
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="register">
                  <RegisterForm />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

function RegisterForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate registration
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 2000)
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <UserPlus className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">가입 신청이 완료되었습니다</h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          관리자 또는 부서장 승인 후 계정이 활성화됩니다.<br />
          최대 1~2일 소요될 수 있습니다.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">이름</Label>
          <Input id="name" placeholder="홍길동" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="rank">직급</Label>
          <Input id="rank" placeholder="경위" required />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="department">소속</Label>
        <Input id="department" placeholder="서울지방경찰청 사이버수사대" required />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="phone">연락처</Label>
        <Input id="phone" type="tel" placeholder="010-1234-5678" required />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="email">이메일</Label>
        <Input id="email" type="email" placeholder="hong@police.go.kr" required />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="reg-username">아이디</Label>
        <Input id="reg-username" placeholder="수사관 아이디" required />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="reg-password">비밀번호</Label>
          <Input id="reg-password" type="password" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirm-password">비밀번호 확인</Label>
          <Input id="confirm-password" type="password" required />
        </div>
      </div>
      
      <Button 
        type="submit" 
        className="w-full h-12 bg-blue-600 hover:bg-blue-700"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>가입 신청 중...</span>
          </div>
        ) : (
          '가입 신청'
        )}
      </Button>
    </form>
  )
}

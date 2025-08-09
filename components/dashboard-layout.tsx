'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Shield, Home, Upload, FileText, Search, TrendingUp, Settings, User, LogOut, Bell, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const navigation = [
    { name: '대시보드', href: '/dashboard', icon: Home },
    { name: '사건 등록', href: '/upload', icon: Upload },
    { name: '사건 관리', href: '/cases', icon: FileText },
    { name: '메일 분석 결과', href: '/analysis', icon: Search },
    { name: '위협 인텔리전스', href: '/threat-intelligence', icon: TrendingUp },
    { name: '환경설정', href: '/settings', icon: Settings },
  ]

  // Mock notification data with hrefs
  const notifications = [
    { id: 1, type: '공조수사 요청', message: '김수사관님이 사건 CASE-2024-001에 대한 공조수사를 요청했습니다.', time: '5분 전', read: false, href: '/cases/CASE-2024-001' },
    { id: 2, type: '새로운 분석 결과', message: '사건 CASE-2024-002의 메일 분석이 완료되었습니다.', time: '1시간 전', read: false, href: '/analysis/CASE-2024-002/detail' },
    { id: 3, type: '시스템 알림', message: '시스템 업데이트가 예정되어 있습니다.', time: '어제', read: true, href: '/settings' },
    { id: 4, type: '고위험 탐지', message: '새로운 고위험 피싱 메일이 탐지되었습니다. (CASE-2024-004)', time: '2시간 전', read: false, href: '/analysis/CASE-2024-004/detail' },
  ]

  const handleNotificationClick = (href: string) => {
    setIsNotificationOpen(false); // Close the dialog
    router.push(href); // Navigate to the specified href
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden mr-2"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              >
                {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              
              <Link href="/dashboard" className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-semibold text-gray-900 hidden sm:block">
                  이메일 보안 분석 시스템
                </span>
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <Dialog open={isNotificationOpen} onOpenChange={setIsNotificationOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="relative">
                    <Bell className="h-5 w-5" />
                    {notifications.filter(n => !n.read).length > 0 && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-red-500">
                        {notifications.filter(n => !n.read).length}
                      </Badge>
                    )}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>알림</DialogTitle>
                    <DialogDescription>
                      새로운 알림 및 요청 사항을 확인하세요.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => (
                        <div 
                          key={notification.id} 
                          className={`p-3 rounded-lg cursor-pointer ${notification.read ? 'bg-gray-50' : 'bg-blue-50 border border-blue-200'}`}
                          onClick={() => handleNotificationClick(notification.href)}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-medium text-gray-900">{notification.type}</span>
                            <span className="text-xs text-gray-500">{notification.time}</span>
                          </div>
                          <p className="text-sm text-gray-700">{notification.message}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-gray-500">새로운 알림이 없습니다.</p>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <span className="hidden sm:block">홍길동 경위</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>내 계정</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    프로필 설정
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    환경 설정
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    로그아웃
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex flex-col h-full pt-16 lg:pt-0">
            <nav className="flex-1 px-4 py-6 space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                      ${isActive 
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }
                    `}
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

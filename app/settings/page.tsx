'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Settings, Users, Shield, Search, Edit, Trash2, Plus, CheckCircle, X } from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'

export default function SettingsPage() {
const [searchQuery, setSearchQuery] = useState('')
const [showAddUser, setShowAddUser] = useState(false)

const users = [
{
  id: 'admin',
  name: '시스템 관리자',
  rank: '최고관리자',
  department: '사건 등록, 사건 관리, 메일 분석 결과, 위협 인텔리전스, 환경 설정',
  status: '시스템 최고 관리자',
  permissions: ['사건 등록', '사건 관리', '메일 분석 결과', '위협 인텔리전스', '환경 설정']
},
{
  id: 'analyst1',
  name: '분석가',
  rank: '부서장',
  department: '사건 등록, 메일 분석 결과',
  status: '이메일 분석 담당자',
  permissions: ['사건 등록', '메일 분석 결과']
}
]

const pendingUsers = [
{
  id: 'pending1',
  name: '홍길동',
  rank: '경위',
  department: '서울지방경찰청 사이버수사대',
  phone: '010-1234-5678',
  email: 'hong@police.go.kr',
  requestDate: '2024-01-15'
},
{
  id: 'pending2',
  name: '김수사',
  rank: '경사',
  department: '부산지방경찰청 사이버수사과',
  phone: '010-5678-9012',
  email: 'kim@police.go.kr',
  requestDate: '2024-01-14'
}
]

const handleApprove = (userId: string) => {
console.log('Approved user:', userId)
// Handle approval logic
}

const handleReject = (userId: string) => {
console.log('Rejected user:', userId)
// Handle rejection logic
}

return (
<DashboardLayout>
  <div className="space-y-8">
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">환경 설정</h1>
      <p className="text-gray-600">시스템 진단의 설정 및 사용자 권한을 관리합니다.</p>
    </div>

    <Tabs defaultValue="user-management" className="space-y-6">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="user-management">관리자 설정</TabsTrigger>
        <TabsTrigger value="access-control">접속 관리</TabsTrigger>
      </TabsList>

      <TabsContent value="user-management" className="space-y-6">
        {/* Access Control Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <span>접속 권한 및 권한 설정</span>
            </CardTitle>
            <CardDescription>
              사용자의 권한, 접속, 직급에 따라 시스템 접근 및 데이터 열람 범위가 달라집니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-blue-50 p-4 rounded-lg space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-blue-900">수사관 (일반 사용자):</p>
                  <p className="text-blue-800 text-sm">본인이 작업 업로드하거나 담당한 사건의 데이터만 열람 가능</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-blue-900">관리자 (부서장):</p>
                  <p className="text-blue-800 text-sm">본인 담당 부서의 속한 수사관들의 모든 사건 및 분석 결과를 열람 가능</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-blue-900">관리자 (관서장):</p>
                  <p className="text-blue-800 text-sm">서울청 관리자: 서울청 사이버수사대 속한 감수사관 이외사건의 모든 데이터 열람 가능</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-blue-900">권한 계층:</p>
                  <p className="text-blue-800 text-sm">{'관서 > 계급 > 직급 순으로 접근 방법이 결정됩니다'}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left">구분</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">접근 범위</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">예시</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium text-blue-600">수사관 (일반 사용자)</td>
                    <td className="border border-gray-300 px-4 py-2">본인 담당 사건 및 업로드 데이터</td>
                    <td className="border border-gray-300 px-4 py-2">감수사관: 본인이 처리한 사건 A 만 열람 가능</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium text-blue-600">관리자 (부서장)</td>
                    <td className="border border-gray-300 px-4 py-2">본인 담당 부서의 속한 수사관들의 모든 사건 및 분석 결과</td>
                    <td className="border border-gray-300 px-4 py-2">부서장: 서울청 사이버수사대 속한 감수사관 이외사건의 모든 사건 열람 가능</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium text-blue-600">관리자 (관서장)</td>
                    <td className="border border-gray-300 px-4 py-2">해당 관서 내 모든 데이터</td>
                    <td className="border border-gray-300 px-4 py-2">서울청 관리자: 서울청 사이버수사대 속한 모든 부서의 데이터 열람 가능</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium text-blue-600">계급/직급별</td>
                    <td className="border border-gray-300 px-4 py-2">독점 계급/직급 이상에서 추가 권한 부여</td>
                    <td className="border border-gray-300 px-4 py-2">경감 이상: 시스템 감사 로그 열람 권한 부여</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* User Management */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-blue-600" />
                <span>관리자 계정 관리</span>
              </CardTitle>
              <CardDescription>시스템 관리자 계정을 관리하세요</CardDescription>
            </div>
            <Button onClick={() => setShowAddUser(true)}>
              <Plus className="h-4 w-4 mr-2" />
              관리자 추가
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="계정명 또는 권한으로 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline">검색</Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">계정</th>
                      <th className="text-left py-3 px-4">권한</th>
                      <th className="text-left py-3 px-4">관리자 권한</th>
                      <th className="text-left py-3 px-4">설명</th>
                      <th className="text-left py-3 px-4">작업</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium">{user.id}</td>
                        <td className="py-3 px-4">{user.rank}</td>
                        <td className="py-3 px-4">{user.department}</td>
                        <td className="py-3 px-4">{user.status}</td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pending Approvals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-orange-600" />
              <span>새 관리자 추가</span>
            </CardTitle>
            <CardDescription>시스템 관리자 계정을 관리하세요</CardDescription>
          </CardHeader>
          <CardContent>
            {showAddUser && (
              <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium">새 관리자 추가</h4>
                  <Button variant="ghost" size="sm" onClick={() => setShowAddUser(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="new-id">계정</Label>
                    <Input id="new-id" placeholder="계정명을 입력하세요" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">비밀번호</Label>
                    <Input id="new-password" type="password" placeholder="비밀번호를 입력하세요" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-rank">권한</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="권한을 선택하세요" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">최고관리자</SelectItem>
                        <SelectItem value="manager">부서장</SelectItem>
                        <SelectItem value="analyst">분석가</SelectItem>
                        <SelectItem value="investigator">수사관</SelectItem> {/* Added '수사관' */}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-department">관서</Label>
                    <Input id="new-department" placeholder="소속 관서를 입력하세요 (예: 서울청 사이버수사대)" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-rank-detail">직급</Label>
                    <Input id="new-rank-detail" placeholder="직급을 입력하세요 (예: 경위)" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-description">설명</Label>
                    <Input id="new-description" placeholder="설명을 입력하세요" />
                  </div>
                </div>
                <div className="mt-4 space-y-4">
                  <div>
                    <Label className="text-sm font-medium">접근 가능 페이지</Label>
                    <div className="mt-2 space-y-2">
                      {['사건 등록', '사건 관리', '메일 분석 결과', '위협 인텔리전스', '환경 설정'].map((page) => (
                        <label key={page} className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">{page}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button>추가</Button>
                    <Button variant="outline" onClick={() => setShowAddUser(false)}>취소</Button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h4 className="font-medium">가입 승인 대기 목록</h4>
              {pendingUsers.map((user) => (
                <div key={user.id} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-4">
                        <h5 className="font-medium">{user.name}</h5>
                        <Badge variant="outline">{user.rank}</Badge>
                      </div>
                      <p className="text-sm text-gray-600">{user.department}</p>
                      <div className="flex space-x-4 text-sm text-gray-500">
                        <span>연락처: {user.phone}</span>
                        <span>이메일: {user.email}</span>
                        <span>신청일: {user.requestDate}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        onClick={() => handleApprove(user.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        승인
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleReject(user.id)}
                        className="text-red-600 border-red-600 hover:bg-red-50"
                      >
                        <X className="h-4 w-4 mr-1" />
                        반려
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="access-control" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>접속 관리</CardTitle>
            <CardDescription>시스템 접속 및 보안 설정을 관리합니다</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-3">보안 정책</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">세션 타임아웃</p>
                      <p className="text-sm text-gray-600">비활성 상태 시 자동 로그아웃 시간</p>
                    </div>
                    <Select defaultValue="30">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15분</SelectItem>
                        <SelectItem value="30">30분</SelectItem>
                        <SelectItem value="60">1시간</SelectItem>
                        <SelectItem value="120">2시간</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">비밀번호 정책</p>
                      <p className="text-sm text-gray-600">최소 8자, 영문/숫자/특수문자 조합</p>
                    </div>
                    <Badge variant="outline">활성화</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">로그인 시도 제한</p>
                      <p className="text-sm text-gray-600">5회 실패 시 계정 잠금</p>
                    </div>
                    <Badge variant="outline">활성화</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  </DashboardLayout>
)
}

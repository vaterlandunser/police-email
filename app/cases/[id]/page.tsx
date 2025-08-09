'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { FileText, Upload, AlertTriangle, CheckCircle, Clock, Download, Eye, Mail, Shield, Globe, ExternalLink, MessageSquare, Send, User } from 'lucide-react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/dashboard-layout'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { mockAnalysisDetails } from '@/app/analysis/[caseId]/detail/page' // Import mockAnalysisDetails

// Helper functions (from the provided code)
const getStatusIcon = (status: string) => {
  if (status === "pass" || status === "normal" || status === "성공") {
    return <CheckCircle className="w-4 h-4 text-green-600" />
  } else if (status === "warning" || status === "suspicious" || status === "주의") {
    return <AlertTriangle className="w-4 h-4 text-orange-600" />
  } else {
    return <X className="w-4 h-4 text-red-600" />
  }
}

const getStatusText = (status: string) => {
  const statusMap: { [key: string]: string } = {
    pass: "정상",
    fail: "실패",
    warning: "주의",
    normal: "정상",
    suspicious: "의심",
    danger: "위험",
    성공: "성공",
    실패: "실패",
    주의: "주의",
  }
  return statusMap[status] || status
}

const getScoreColor = (score: number) => {
  if (score >= 80) return 'text-red-600'
  if (score >= 50) return 'text-yellow-600'
  return 'text-green-600'
}

const getRiskIcon = (risk: string) => {
  switch (risk) {
    case 'high': return <AlertTriangle className="h-4 w-4 text-red-600" />
    case 'medium': return <Clock className="h-4 w-4 text-yellow-600" />
    case 'low': return <CheckCircle className="h-4 w-4 text-green-600" />
    default: return <Clock className="h-4 w-4 text-gray-600" />
  }
}

const getRiskColor = (risk: string) => {
  switch (risk) {
    case 'high': return 'bg-red-100 text-red-800'
    case 'medium': return 'bg-yellow-100 text-yellow-800'
    case 'low': return 'bg-green-100 text-green-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

export default function CaseDetailPage({ params }: { params: { id: string } }) {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [newComment, setNewComment] = useState('')

  // Mock analysis logs for all cases, similar to app/analysis/page.tsx
  const mockCaseAnalysisLogs = [
    {
      id: 'LOG-2024-001',
      caseId: 'CASE-2024-001',
      caseName: '고위험 피싱 메일 탐지 - CEO 사칭',
      emailSubject: '[긴급] 해외 송금 요청 - 즉시 처리 바람',
      sender: 'ceo@company-fake.com',
      analysisDate: '2024-01-15 14:30:22',
      status: '완료',
      riskLevel: 'high',
      threatType: '피싱',
      score: 85,
      findings: ['SPF 실패', '도메인 블랙리스트', '의심스러운 첨부파일']
    },
    {
      id: 'LOG-2024-002',
      caseId: 'CASE-2024-002',
      caseName: '악성 첨부파일 분석',
      emailSubject: '중요 문서 검토 요청',
      sender: 'partner@suspicious-domain.com',
      analysisDate: '2024-01-14 16:45:11',
      status: '완료',
      riskLevel: 'medium',
      threatType: '악성코드',
      score: 65,
      findings: ['DKIM 없음', '의심스러운 JavaScript', '알려진 악성 해시']
    },
    {
      id: 'LOG-2024-003',
      caseId: 'CASE-2024-003',
      caseName: '대량 스팸 메일 분석',
      emailSubject: '특별 할인 혜택 안내',
      sender: 'noreply@spam-sender.net',
      analysisDate: '2024-01-13 09:15:33',
      status: '분석중',
      riskLevel: 'low',
      threatType: '스팸',
      score: 35,
      findings: ['대량 발송', '수신거부 링크 없음']
    },
    {
      id: 'LOG-2024-004',
      caseId: 'CASE-2024-004',
      caseName: '랜섬웨어 유포 메일',
      emailSubject: '청구서 확인 요청',
      sender: 'billing@fake-company.org',
      analysisDate: '2024-01-12 11:22:45',
      status: '완료',
      riskLevel: 'high',
      threatType: '랜섬웨어',
      score: 92,
      findings: ['악성 첨부파일', 'C&C 서버 통신', '암호화 루틴 탐지']
    }
  ]

  // Filter analysis logs for the current case
  const currentCaseAnalysisLogs = mockCaseAnalysisLogs.filter(log => log.caseId === params.id);

  // Dynamically get case data from mockAnalysisDetails (for general case info)
  const caseDetailData = mockAnalysisDetails[params.id] || mockAnalysisDetails['CASE-2024-001']; // Fallback

  // Mock case data (some fields are still mocked if not in mockAnalysisDetails)
  const caseData = {
    id: params.id,
    name: caseDetailData.emailInfo.subject, // Use subject as case name
    type: '피싱', // Placeholder, could be derived from analysisData
    status: '진행중', // Placeholder
    priority: 'high', // Placeholder
    investigator: '김수사관',
    reporter: '이분석가',
    createdAt: '2024-01-15',
    riskLevel: caseDetailData.overallScore >= 80 ? 'high' : caseDetailData.overallScore >= 50 ? 'medium' : 'low',
    description: 'CEO를 사칭한 송금 요청 피싱 메일에 대한 상세 분석. 발신자가 실제 CEO의 이메일 주소를 스푸핑하여 긴급 송금을 요청하는 내용으로 구성되어 있음.',
    emailCount: 25, // Placeholder
    attachmentCount: caseDetailData.attachments.length,
    commentsCount: 12, // Placeholder
    lastUpdate: '2024-01-15 14:30', // Placeholder
    files: caseDetailData.attachments.map((att: any) => ({ // Map attachments to files
      name: att.filename,
      size: att.size,
      uploadDate: '2024-01-15', // Placeholder
      hash: att.hash,
      virusTotalUrl: att.virusTotalUrl,
    })),
    comments: [
      { author: '김수사관', time: '2시간 전', content: '첨부파일에서 악성코드 발견. @박전문가 추가 분석 부탁드립니다.' },
      { author: '박전문가', time: '1시간 전', content: '분석 완료했습니다. 랜섬웨어 변종으로 확인됩니다.' },
    ]
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          return 100
        }
        return prev + 20
      })
    }, 300)
  }

  const handleCommentSubmit = () => {
    if (newComment.trim() === '') return
    console.log('New comment:', newComment)
    // Simulate adding comment
    setNewComment('')
    alert('댓글이 등록되었습니다.')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case '완료': return 'bg-green-100 text-green-800'
      case '진행중': return 'bg-blue-100 text-blue-800'
      case '긴급': return 'bg-red-100 text-red-800'
      case '접수': return 'bg-yellow-100 text-yellow-800'
      case '대기': return 'bg-gray-100 text-gray-800'
      case '분석중': return 'bg-blue-100 text-blue-800' // Added for analysis status
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const generateReport = async () => {
    const input = document.getElementById('case-detail-content');
    if (!input) return;

    // Mask sensitive information for the report
    const originalInvestigator = caseData.investigator;
    const originalReporter = caseData.reporter;
    caseData.investigator = '***수사관'; // Masking
    caseData.reporter = '***분석가'; // Masking

    const pdf = new jsPDF('p', 'mm', 'a4');
    const width = pdf.internal.pageSize.getWidth();
    const height = pdf.internal.pageSize.getHeight();

    // Add title and case ID
    pdf.setFontSize(20);
    pdf.text('사건 분석 보고서', width / 2, 20, { align: 'center' });
    pdf.setFontSize(12);
    pdf.text(`사건번호: ${caseData.id}`, width / 2, 30, { align: 'center' });
    pdf.text(`사건명: ${caseData.name}`, width / 2, 37, { align: 'center' });

    // Capture content as image
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    
    const imgWidth = width - 20; // 10mm margin on each side
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let position = 45; // Starting Y position after title

    if (imgHeight > height - position - 10) { // Check if content fits on one page
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, height - position - 10);
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight - (height - position - 10));
    } else {
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    }

    pdf.save(`보고서_${caseData.id}.pdf`);

    // Restore original data
    caseData.investigator = originalInvestigator;
    caseData.reporter = originalReporter;
  };

  return (
    <DashboardLayout>
      <div className="space-y-8" id="case-detail-content"> {/* Added ID for PDF generation */}
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Badge className={getStatusColor(caseData.status)}>
                {caseData.status}
              </Badge>
              <Badge className={getPriorityColor(caseData.priority)}>
                {caseData.priority === 'high' ? '높음' : 
                 caseData.priority === 'medium' ? '보통' : '낮음'}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">{caseData.name}</h1>
            <p className="text-gray-600 mt-1">사건번호: {caseData.id}</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" asChild>
              <Link href="/cases">
                목록으로
              </Link>
            </Button>
            <Button onClick={generateReport}> {/* Added onClick for report generation */}
              <Download className="h-4 w-4 mr-2" />
              보고서 다운로드
            </Button>
          </div>
        </div>

        {/* Tabs - Only "사건 개요" remains */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-1"> {/* Only one tab */}
            <TabsTrigger value="overview">사건 개요</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 사건 정보 (Case Information) */}
              <Card>
                <CardHeader>
                  <CardTitle>사건 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">상태</p>
                      <p className="text-lg capitalize">{caseData.status}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">우선순위</p>
                      <p className="text-lg capitalize">{caseData.priority}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">담당자</p>
                      <p className="text-lg">{caseData.investigator}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">신고자</p>
                      <p className="text-lg">{caseData.reporter}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 진행 현황 (Progress Status) */}
              <Card>
                <CardHeader>
                  <CardTitle>진행 현황</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">이메일</p>
                      <p className="text-lg">{caseData.emailCount}개</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">첨부파일</p>
                      <p className="text-lg">{caseData.attachmentCount}개</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">댓글</p>
                      <p className="text-lg">{caseData.commentsCount}개</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">최종 업데이트</p>
                      <p className="text-lg">{caseData.lastUpdate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 이메일 업로드 (Email Upload) */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <span>이메일 업로드</span>
                </CardTitle>
                <CardDescription>
                  이 사건과 관련된 추가 이메일 파일을 업로드합니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-gray-600 mb-2">이메일 파일을 드래그하거나 클릭하여 업로드</p>
                  <input
                    type="file"
                    multiple
                    accept=".eml,.msg,.pst,.ost,.mbox"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="additional-email-files"
                  />
                  <Button variant="outline" onClick={() => document.getElementById('additional-email-files')?.click()}>
                    파일 선택
                  </Button>
                  {isUploading && (
                    <div className="mt-4">
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* 메일 분석 결과 섹션 (Mail Analysis Results Section) */}
            <Card>
              <CardHeader>
                <CardTitle>메일 분석 결과</CardTitle> {/* Changed title */}
                <CardDescription>이메일에 대한 종합 분석 결과입니다</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  {currentCaseAnalysisLogs.length > 0 ? (
                    currentCaseAnalysisLogs.map((log) => {
                      return (
                        <div key={log.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  {getRiskIcon(log.riskLevel)}
                                  <div>
                                    <h3 className="text-lg font-semibold text-gray-900">{log.emailSubject}</h3>
                                    <p className="text-sm text-gray-500">사건: {log.caseId} • {log.caseName}</p>
                                  </div>
                                </div>
                                <div className="flex space-x-2">
                                  <Badge className={getStatusColor(log.status)}>
                                    {log.status}
                                  </Badge>
                                  <Badge className={getRiskColor(log.riskLevel)}>
                                    {log.riskLevel === 'high' ? '높음' : 
                                     log.riskLevel === 'medium' ? '보통' : '낮음'}
                                  </Badge>
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                                <div>
                                  <p className="text-sm font-medium text-gray-500">발신자</p>
                                  <p className="text-sm font-mono">{log.sender}</p>
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-500">위협 유형</p>
                                  <p className="text-sm">{log.threatType}</p>
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-500">위험 점수</p>
                                  <p className={`text-sm font-bold ${getScoreColor(log.score)}`}>{log.score}/100</p>
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-500">분석 시간</p>
                                  <p className="text-sm">{log.analysisDate}</p>
                                </div>
                              </div>

                              <div className="mb-3">
                                <p className="text-sm font-medium text-gray-500 mb-2">주요 발견사항</p>
                                <div className="flex flex-wrap gap-2">
                                  {log.findings.map((finding, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {finding}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm" asChild>
                                <Link href={`/analysis/${log.caseId}/detail`}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  상세 분석 결과
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <p className="text-center text-gray-500 py-8">이 사건에 대한 메일 분석 결과가 없습니다.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* 첨부 파일 업로드 (Attachment Upload) */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="h-5 w-5 text-blue-600" />
                  <span>첨부 파일 업로드</span>
                </CardTitle>
                <CardDescription>
                  이 사건과 관련된 추가 첨부 파일을 업로드합니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-gray-600 mb-2">첨부 파일을 드래그하거나 클릭하여 업로드</p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.txt,.zip,.jpg,.png" // Example attachment types
                    onChange={handleFileUpload}
                    className="hidden"
                    id="additional-attachment-files"
                  />
                  <Button variant="outline" onClick={() => document.getElementById('additional-attachment-files')?.click()}>
                    파일 선택
                  </Button>
                  {isUploading && (
                    <div className="mt-4">
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* 첨부 파일 리스트 (Attachment List) */}
            <Card>
              <CardHeader>
                <CardTitle>첨부 파일 목록</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {caseData.files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{file.name}</p>
                          <p className="text-sm text-gray-500">{file.size} • {file.uploadDate}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => file.virusTotalUrl && window.open(file.virusTotalUrl, "_blank")}
                          disabled={!file.virusTotalUrl}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          평판 정보
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          다운로드
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 댓글 및 협업 (Comments & Collaboration) */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-blue-600" />
                  <span>댓글 및 협업</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  {caseData.comments.map((comment, index) => (
                    <div key={index} className="border-b pb-4 last:border-b-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <User className="h-4 w-4 text-gray-500" />
                        <span className="font-medium text-gray-900">{comment.author}</span>
                        <span className="text-sm text-gray-500">{comment.time}</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{comment.content}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t flex items-end gap-2"> {/* Adjusted for button alignment */}
                  <Textarea
                    placeholder="댓글을 작성하세요. @사용자명으로 멘션할 수 있습니다."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={3}
                    className="flex-1"
                  />
                  <Button onClick={handleCommentSubmit} className="h-fit"> {/* Adjusted height */}
                    댓글 작성
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

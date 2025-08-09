'use client'

import { useState, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Upload, FileText, AlertCircle, CheckCircle, X, Info, Shield } from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'

export default function UploadPage() {
  const [emailFiles, setEmailFiles] = useState<File[]>([])
  const [attachmentFiles, setAttachmentFiles] = useState<File[]>([])
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [dragActiveEmail, setDragActiveEmail] = useState(false)
  const [dragActiveAttachment, setDragActiveAttachment] = useState(false)

  const supportedEmailFormats = ['.eml', '.msg', '.pst', '.ost', '.mbox']
  const supportedAttachmentFormats = ['.pdf', '.txt', '.zip', '.jpg', '.png', '.doc', '.docx', '.xls', '.xlsx'] // Added more common attachment types
  const maxFileSize = 10 * 1024 * 1024 * 1024 // 10GB

  const handleDrag = useCallback((e: React.DragEvent, type: 'email' | 'attachment') => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      if (type === 'email') setDragActiveEmail(true)
      else setDragActiveAttachment(true)
    } else if (e.type === "dragleave") {
      if (type === 'email') setDragActiveEmail(false)
      else setDragActiveAttachment(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent, type: 'email' | 'attachment') => {
    e.preventDefault()
    e.stopPropagation()
    if (type === 'email') setDragActiveEmail(false)
    else setDragActiveAttachment(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files)
    handleFiles(droppedFiles, type)
  }, [])

  const handleFiles = (newFiles: File[], type: 'email' | 'attachment') => {
    const supportedFormats = type === 'email' ? supportedEmailFormats : supportedAttachmentFormats
    const setFilesState = type === 'email' ? setEmailFiles : setAttachmentFiles

    const validFiles = newFiles.filter(file => {
      const extension = '.' + file.name.split('.').pop()?.toLowerCase()
      return supportedFormats.includes(extension) && file.size <= maxFileSize
    })
    
    setFilesState(prev => [...prev, ...validFiles])
  }

  const removeFile = (index: number, type: 'email' | 'attachment') => {
    if (type === 'email') {
      setEmailFiles(prev => prev.filter((_, i) => i !== index))
    } else {
      setAttachmentFiles(prev => prev.filter((_, i) => i !== index))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (emailFiles.length === 0 && attachmentFiles.length === 0) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          // Redirect to case management
          setTimeout(() => {
            window.location.href = '/cases'
          }, 1000)
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">새 사건 등록</h1>
          <p className="text-gray-600">이메일 파일을 업로드하여 새로운 사건을 등록합니다</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Case Information Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>사건 정보</CardTitle>
                <CardDescription>사건에 대한 기본 정보를 입력하세요</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="case-name">사건명 *</Label>
                      <Input 
                        id="case-name" 
                        placeholder="예: 피싱 메일 분석 사건"
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="case-type">사건 유형 *</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="사건 유형 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="phishing">피싱</SelectItem>
                          <SelectItem value="malware">악성코드</SelectItem>
                          <SelectItem value="spam">스팸</SelectItem>
                          <SelectItem value="fraud">사기</SelectItem>
                          <SelectItem value="other">기타</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="investigator">담당 수사관 *</Label>
                      <Input 
                        id="investigator" 
                        placeholder="홍길동"
                        defaultValue="홍길동"
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="priority">우선순위 *</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="우선순위 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">높음</SelectItem>
                          <SelectItem value="medium">보통</SelectItem>
                          <SelectItem value="low">낮음</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">사건 설명</Label>
                    <Textarea 
                      id="description"
                      placeholder="사건에 대한 상세 설명을 입력하세요..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="keywords">키워드</Label>
                    <Input 
                      id="keywords" 
                      placeholder="관련 키워드를 쉼표로 구분하여 입력 (예: 피싱, CEO, 송금)"
                    />
                  </div>

                  {isUploading && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>업로드 진행률</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} />
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-blue-600 hover:bg-blue-700"
                    disabled={(emailFiles.length === 0 && attachmentFiles.length === 0) || isUploading}
                  >
                    {isUploading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>사건 등록 중...</span>
                      </div>
                    ) : (
                      <>
                        <Shield className="w-4 h-4 mr-2" />
                        사건 등록 및 분석 시작
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Email Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="h-5 w-5 text-blue-600" />
                  <span>이메일 업로드</span>
                </CardTitle>
                <CardDescription>
                  분석할 이메일 파일을 업로드하세요 (최대 10GB)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`
                    border-2 border-dashed rounded-lg p-8 text-center transition-colors
                    ${dragActiveEmail 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-300 hover:border-gray-400'
                    }
                  `}
                  onDragEnter={(e) => handleDrag(e, 'email')}
                  onDragLeave={(e) => handleDrag(e, 'email')}
                  onDragOver={(e) => handleDrag(e, 'email')}
                  onDrop={(e) => handleDrop(e, 'email')}
                >
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-lg font-medium text-gray-900 mb-2">
                    이메일 파일을 드래그하여 업로드하거나
                  </p>
                  <Button variant="outline" onClick={() => document.getElementById('email-file-input')?.click()}>
                    파일 선택
                  </Button>
                  <input
                    id="email-file-input"
                    type="file"
                    multiple
                    accept=".eml,.msg,.pst,.ost,.mbox"
                    className="hidden"
                    onChange={(e) => handleFiles(Array.from(e.target.files || []), 'email')}
                  />
                  <p className="text-sm text-gray-500 mt-4">
                    지원 형식: {supportedEmailFormats.join(', ')}
                  </p>
                </div>

                {/* Email File List */}
                {emailFiles.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h4 className="font-medium text-gray-900">업로드된 이메일 ({emailFiles.length})</h4>
                    {emailFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium text-gray-900">{file.name}</p>
                            <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index, 'email')}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Attachment Upload Section - New */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="h-5 w-5 text-blue-600" />
                  <span>첨부 파일 업로드</span>
                </CardTitle>
                <CardDescription>
                  분석할 첨부 파일을 업로드하세요 (최대 10GB)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`
                    border-2 border-dashed rounded-lg p-8 text-center transition-colors
                    ${dragActiveAttachment 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-300 hover:border-gray-400'
                    }
                  `}
                  onDragEnter={(e) => handleDrag(e, 'attachment')}
                  onDragLeave={(e) => handleDrag(e, 'attachment')}
                  onDragOver={(e) => handleDrag(e, 'attachment')}
                  onDrop={(e) => handleDrop(e, 'attachment')}
                >
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-lg font-medium text-gray-900 mb-2">
                    첨부 파일을 드래그하여 업로드하거나
                  </p>
                  <Button variant="outline" onClick={() => document.getElementById('attachment-file-input')?.click()}>
                    파일 선택
                  </Button>
                  <input
                    id="attachment-file-input"
                    type="file"
                    multiple
                    accept={supportedAttachmentFormats.join(',')}
                    className="hidden"
                    onChange={(e) => handleFiles(Array.from(e.target.files || []), 'attachment')}
                  />
                  <p className="text-sm text-gray-500 mt-4">
                    지원 형식: {supportedAttachmentFormats.join(', ')}
                  </p>
                </div>

                {/* Attachment File List */}
                {attachmentFiles.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h4 className="font-medium text-gray-900">업로드된 첨부 파일 ({attachmentFiles.length})</h4>
                    {attachmentFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium text-gray-900">{file.name}</p>
                            <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index, 'attachment')}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Information Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Info className="h-5 w-5 text-blue-600" />
                  <span>업로드 안내</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">지원 파일 형식 (이메일)</p>
                      <p className="text-sm text-gray-600">EML, MSG, PST, OST, MBOX</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">지원 파일 형식 (첨부)</p>
                      <p className="text-sm text-gray-600">PDF, TXT, ZIP, JPG, PNG, DOC, DOCX, XLS, XLSX</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">최대 파일 크기</p>
                      <p className="text-sm text-gray-600">10GB (내부 10Gbps 망 지원)</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">압축 파일 미지원</p>
                      <p className="text-sm text-gray-600">ZIP, RAR 등 압축 파일은 지원하지 않습니다</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>분석 프로세스</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1</div>
                    <div>
                      <p className="font-medium">파일 업로드</p>
                      <p className="text-sm text-gray-600">이메일 파일 업로드</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">2</div>
                    <div>
                      <p className="font-medium">헤더 분석</p>
                      <p className="text-sm text-gray-600">이메일 헤더 정보 추출</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">3</div>
                    <div>
                      <p className="font-medium">위협 분석</p>
                      <p className="text-sm text-gray-600">악성 코드 및 피싱 탐지</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">4</div>
                    <div>
                      <p className="font-medium">결과 생성</p>
                      <p className="text-sm text-gray-600">분석 보고서 작성</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

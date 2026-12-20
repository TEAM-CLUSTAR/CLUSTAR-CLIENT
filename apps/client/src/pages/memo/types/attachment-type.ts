/** 업로드 중이거나 실패해서 아직 메모에 들어가지 않은 첨부 (화면 표시에 필요한 값만) */
export interface PendingAttachment {
  id: string;
  type: 'image' | 'file';
  status: 'uploading' | 'failed';
  progress: number;
  fileName: string;
  fileSize: string;
}

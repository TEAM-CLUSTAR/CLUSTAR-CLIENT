/**
 * 파일을 원본 이름으로 내려받음
 */
export const downloadFile = async (url: string, fileName: string) => {
  let response: Response;

  try {
    response = await fetch(url);
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }

  if (!response.ok) {
    throw new Error(`파일을 받지 못했어요 (${response.status})`);
  }

  const blobUrl = URL.createObjectURL(await response.blob());
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(blobUrl);
};

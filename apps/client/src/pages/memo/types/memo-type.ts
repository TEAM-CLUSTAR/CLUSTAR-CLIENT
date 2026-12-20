import { components } from '@shared/types/schema';

export type ImageType =
  | {
      status: 'saved';
      clientId: string;
      imageId: number;
      imageUrl: string;
      imageName: string;
      imageSize: string;
    }
  | {
      status: 'uploaded';
      clientId: string;
      s3Key: string;
      imageUrl: string;
      imageName: string;
      imageSize: string;
    };

export type FileType =
  | {
      status: 'saved';
      clientId: string;
      fileId: number;
      fileUrl: string;
      fileName: string;
      fileSize: string;
    }
  | {
      status: 'uploaded';
      clientId: string;
      s3Key: string;
      fileUrl: string;
      fileName: string;
      fileSize: string;
    };

export type MemoTag = components['schemas']['MemoTagInfo'] & { tagId: number };

export type MemoType = {
  memoId: number | null;
  title: string;
  content: string;
  images: ImageType[];
  files: FileType[];
  tagList: MemoTag[];
  createdAt: string;
  updatedAt: string;
  isAiGenerated: boolean;
  sourceMemoTitleList: string[];
};

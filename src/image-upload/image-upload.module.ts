import { Module } from '@nestjs/common';
import { ImageUploadService } from './services/image-upload.service';

@Module({
  providers: [ImageUploadService]
})
export class ImageUploadModule {}

import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
  BadRequestException,
  UseGuards,
  Req,
  Query,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';
import { CompanionService } from './companion.service';
import { CreateCompanionDto } from './dto/create-companion.dto';
import { UpdateCompanionDto } from './dto/update-companion.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { RequestWithUser } from 'src/auth/types/auth.types';
import { SetTagToUserDto } from './dto/set-tag-to-companion.dto';
import { SetDateTypeToUserDto } from './dto/set-date-type-to-companion.dto copy';
import { CompanionFilterDto } from './dto/companion-filter.dto';

const MAX_PROFILE_IMAGE_COUNT = 5;
const MAX_PROFILE_IMAGE_SIZE_MB = 5;
const MAX_PROFILE_IMAGE_SIZE_BYTES = MAX_PROFILE_IMAGE_SIZE_MB * 1024 * 1024;

@Controller('companion')
export class CompanionController {
  constructor(private readonly companionService: CompanionService) {}

  @Post()
  create(@Body() createCompanionDto: CreateCompanionDto) {
    return this.companionService.create(createCompanionDto);
  }

  @UseGuards(JwtAuthGuard)
  @Post('upload-photos') // Renombrado para claridad
  @UseInterceptors(
    FilesInterceptor('photos', MAX_PROFILE_IMAGE_COUNT, { // 'photos' como el nombre del campo, y MAX_COUNT
      storage: memoryStorage(), // Usar memoryStorage para procesar en memoria
      limits: {
        fileSize: MAX_PROFILE_IMAGE_SIZE_BYTES,
      },
      fileFilter: (req, file, cb) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
        if (allowedTypes.includes(file.mimetype)) {
          cb(null, true);
        } else {
          cb(
            new BadRequestException(
              `Tipo de archivo no permitido: ${file.mimetype}. Permitidos: ${allowedTypes.join(', ')}`,
            ),
            false,
          );
        }
      },
    }),
  )
  async uploadPhotos(
    @UploadedFiles(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: MAX_PROFILE_IMAGE_SIZE_BYTES }),
          new FileTypeValidator({ fileType: /image\/(jpeg|png|webp|jpg)/ }),
        ],
        fileIsRequired: true,
      }),
    )
    files: Array<Express.Multer.File>,
    @Req() req: RequestWithUser,
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException('No se subieron archivos.');
    }
    // Llamar al servicio para manejar la subida y asociación de las fotos
    return this.companionService.uploadAndAddPhotos(+req.user.userId, files);
  }

  @Post('/tag')
  updateSetTagToUser(@Body() setTagToUserDto: SetTagToUserDto) {
    return this.companionService.updateSetTagToUser(setTagToUserDto);
  }

  @Post('/date-type')
  updateSetDateTypeToUser(@Body() setDateTypeToUserDto: SetDateTypeToUserDto) {
    return this.companionService.updateSetDateTypeToUser(setDateTypeToUserDto);
  }

  @Get()
  findAll(@Query() filter: CompanionFilterDto) {
    return this.companionService.findAll(filter);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.companionService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCompanionDto: UpdateCompanionDto,
  ) {
    return this.companionService.update(+id, updateCompanionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.companionService.remove(+id);
  }
}

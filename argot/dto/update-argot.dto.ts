import { PartialType } from '@nestjs/mapped-types';
import { CreateArgotDto } from './create-argot.dto';

export class UpdateArgotDto extends PartialType(CreateArgotDto) {}

import { PartialType } from '@nestjs/mapped-types';
import { CreateNinjaDto } from './create-ninja.dto.js';

export class UpdateNinjaDto extends PartialType(CreateNinjaDto) {}

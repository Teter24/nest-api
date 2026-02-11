import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ArgotService } from './argot.service';
import { CreateArgotDto } from './dto/create-argot.dto';
import { UpdateArgotDto } from './dto/update-argot.dto';

@Controller('argot')
export class ArgotController {
  constructor(private readonly argotService: ArgotService) {}

  @Post()
  create(@Body() createArgotDto: CreateArgotDto) {
    return this.argotService.create(createArgotDto);
  }

  @Get()
  findAll() {
    return this.argotService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.argotService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateArgotDto: UpdateArgotDto) {
    return this.argotService.update(+id, updateArgotDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.argotService.remove(+id);
  }
}

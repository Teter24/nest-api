import { Module } from '@nestjs/common';
import { ArgotService } from './argot.service';
import { ArgotController } from './argot.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Argot } from './entities/argot.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Argot])],
  controllers: [ArgotController],
  providers: [ArgotService],
})
export class ArgotModule {

}

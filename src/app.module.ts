import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArgotModule } from '../argot/argot.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 8889,
      username: 'root',
      password: 'root',
      database: 'argot',
      autoLoadEntities: true,
      synchronize: true, 
    }),
    ArgotModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  
}


import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './controllers/user.controller';
import { UserService } from './service/user.service';
import { RequestController } from './controllers/request.controller';
import { RequestService } from './service/request.service';
import { Request } from './request/request.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'parcelbuddy',
      entities: [User, Request, __dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([User, Request]),
  ],
  controllers: [UserController, AppController, RequestController],
  providers: [UserService, AppService, RequestService],
})
export class AppModule { }

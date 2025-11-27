import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { LogsModule } from './logss/logs.module';
import { EquipmentModule } from './equipment/equipment.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';

@Module({
  imports: [UsersModule, EquipmentModule, LogsModule,TypeOrmModule.forRoot({
    type:  'postgres',
    host:  'localhost',
    port:  5432,
    username:  'postgres',
    password:  '123456',
    database:  'users_db',
    entities:  [User],
    synchronize:  true,
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

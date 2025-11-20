import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';
import { EquipmentService } from './equipment/equipment.service';
import { LogsModule } from './logss/logs.module';
import { LogsController } from './logss/logs.controller';
import { EquipmentModule } from './equipment/equipment.module';
import { EquipmentService } from './equipment/equipment.service';

@Module({
  imports: [UsersModule, EquipmentModule, LogsModule],
  controllers: [AppController, UsersController, LogsController],
  providers: [AppService, EquipmentService],
})
export class AppModule {}

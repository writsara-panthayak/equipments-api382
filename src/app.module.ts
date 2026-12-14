import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EquipmentsModule } from './equipments/equipments.module.js';

@Module({
  imports: [EquipmentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

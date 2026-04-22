import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GsiModule } from './gsi/gsi.module';

@Module({
  imports: [GsiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

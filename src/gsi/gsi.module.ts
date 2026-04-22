import { Module } from '@nestjs/common';
import { GsiController } from './gsi.controller';
import { GsiService } from './gsi.service';

@Module({
  controllers: [GsiController],
  providers: [GsiService]
})
export class GsiModule {}

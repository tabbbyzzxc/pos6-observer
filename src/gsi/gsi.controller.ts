import { Controller, Post, Body, Param, HttpCode } from '@nestjs/common';
import { GsiService } from './gsi.service';

@Controller('gsi')
export class GsiController {
    constructor(private readonly gsiService: GsiService) { }

    @Post(':streamerId')
    @HttpCode(200)
    handleGsiData(
        @Param('streamerId') streamerId: string,
        @Body() payload: any
    ) {
        return this.gsiService.processGameState(streamerId, payload);
    }
}
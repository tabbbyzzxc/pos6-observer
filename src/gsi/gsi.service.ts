import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class GsiService {
    private readonly logger = new Logger(GsiService.name);

    processGameState(streamerId: string, data: any) {
        if (data.player) {
            const kills = data.player.kills || 0;
            const deaths = data.player.deaths || 0;
            const assists = data.player.assists || 0;

            this.logger.debug(`[Streamer ${streamerId}] Current KDA: ${kills}/${deaths}/${assists}`);
        }

        return { status: 'success' };
    }
}
import { Controller, Post, Delete, Param, UseGuards, Req } from '@nestjs/common';
import { CrushService } from './crush.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('crush')
@UseGuards(JwtAuthGuard)
export class CrushController {
    constructor(private crushService: CrushService) { }

    @Post(':userId')
    addCrush(@Param('userId') userId: string, @Req() req: any) {
        return this.crushService.addCrush(req.user.id, userId);
    }

    @Delete(':userId')
    removeCrush(@Param('userId') userId: string, @Req() req: any) {
        return this.crushService.removeCrush(req.user.id, userId);
    }
}

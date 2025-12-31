import { Body, Controller, Get, Patch, Query, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateUserDto } from './dto/user.dto';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
    constructor(private userService: UserService) { }

    @Get('me')
    getMe(@Req() req) {
        return this.userService.getProfile(req.user.id);
    }

    @Patch('me')
    updateMe(@Req() req, @Body() dto: UpdateUserDto) {
        return this.userService.updateProfile(req.user.id, dto);
    }

    @Get('search')
    search(@Query('q') q: string, @Req() req) {
        return this.userService.searchUsers(q, req.user.id);
    }
}

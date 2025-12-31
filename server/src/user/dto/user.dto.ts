import { IsOptional, IsString, IsEnum } from 'class-validator';

enum PrivacyMode {
    DISCOVERABLE = 'DISCOVERABLE',
    HIDDEN = 'HIDDEN',
}

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    bio?: string;

    @IsOptional()
    @IsString()
    photo?: string;

    @IsOptional()
    @IsEnum(PrivacyMode)
    privacy?: PrivacyMode;
}

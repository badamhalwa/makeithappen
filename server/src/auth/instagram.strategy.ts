import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-instagram';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class InstagramStrategy extends PassportStrategy(Strategy, 'instagram') {
    constructor(config: ConfigService) {
        super({
            clientID: config.get('INSTAGRAM_CLIENT_ID') || 'stub_id',
            clientSecret: config.get('INSTAGRAM_CLIENT_SECRET') || 'stub_secret',
            callbackURL: config.get('INSTAGRAM_CALLBACK_URL') || 'http://localhost:3001/auth/instagram/callback',
            scope: ['user_profile'],
        });
    }

    async validate(accessToken: string, refreshToken: string, profile: any, done: Function) {
        const { username, id, _json } = profile;
        const user = {
            instagramId: id,
            username: username,
            photo: _json?.profile_picture_url,
            accessToken,
        };
        done(null, user);
    }
}

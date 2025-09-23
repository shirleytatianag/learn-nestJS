import {ConfigModule, ConfigService} from "@nestjs/config";
import {JwtModule} from "@nestjs/jwt";
import {Module} from '@nestjs/common';
import {PassportModule} from "@nestjs/passport";
import {AuthService} from './services/auth.service';
import {UsersModule} from "../users/users.module";
import {LocalStrategy} from "./strategies/local.strategy";
import {AuthController} from "./controllers/auth.controller";
import {Env} from "../../.env.model";
import {JwtStrategy} from "./strategies/jwt.strategy";

// import { config } from 'dotenv';
// config()

@Module({
  imports: [UsersModule, PassportModule,
  JwtModule.registerAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: ConfigService<Env>) => ({
      secret: configService.get('JWT_SECRET', { infer: true }),
      signOptions: {expiresIn: '60m'},
    }),
  })],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  controllers: [AuthController]
})
export class AuthModule {
}

// JwtModule.register({
//   secret: process.env.JWT_SECRET,
//   signOptions: {expiresIn: '60m'},
// })

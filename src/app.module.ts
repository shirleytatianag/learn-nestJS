import {Module} from '@nestjs/common';
import {ConfigModule, ConfigService} from '@nestjs/config';
import {UsersModule} from './users/users.module';
import {TypeOrmModule} from "@nestjs/typeorm";
import {Env} from "../.env.model";
import { PostsModule } from './posts/posts.module';
import { AuthModule } from './auth/auth.module';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: (configService : ConfigService<Env>)=> ({
        type: 'postgres',
        host: configService.get('DATABASE_HOST', {infer:true}),
        port: configService.get("DATABASE_PORT",{infer:true}   ),
        username: configService.get("DATABASE_USERNAME", {infer:true}),
        password: configService.get("DATABASE_PASSWORD", {infer:true}),
        database: configService.get("DATABASE_NAME", {infer:true}),
        autoLoadEntities: true,
        synchronize: false,
      }),
      inject: [ConfigService],
    }),
    UsersModule,
    PostsModule,
    AuthModule,
    AiModule],
})
export class AppModule {
}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { BookmarkEntity } from './entities/bookmark.entity';
import { IntakeSubmissionEntity } from './entities/intake-submission.entity';
import { SessionTokenEntity } from './entities/session-token.entity';
import { UserEntity } from './entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      SessionTokenEntity,
      BookmarkEntity,
      IntakeSubmissionEntity,
    ]),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService, TypeOrmModule],
})
export class AuthModule {}

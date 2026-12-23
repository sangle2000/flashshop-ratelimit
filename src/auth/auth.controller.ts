import {
  Body,
  Controller,
  HttpCode,
  Post,
  UnauthorizedException,
} from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { LoginAttemptService } from "./login-attempt.service";

const USERS: Record<string, string> = { an: "123456", binh: "abcdef" };

@Controller("auth")
export class AuthController {
  constructor(private readonly attempts: LoginAttemptService) {}

  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  @Post("login")
  @HttpCode(200)
  login(@Body() dto: { username: string; password: string }) {
    this.attempts.assertNotLocked(dto.username);

    if (USERS[dto?.username] !== dto?.password) {
      this.attempts.recordFailure(dto.username);
      throw new UnauthorizedException("Tai khoan hoac mat khau khong dung.");
    }

    this.attempts.recordSuccess(dto.username);
    return { accessToken: `${dto.username}:free` };
  }

  @Throttle({ default: { ttl: 60_000, limit: 1 } })
  @Post("send-otp")
  @HttpCode(200)
  sendOtp(@Body() dto: { phone: string }) {
    return { sent: true, phone: dto?.phone };
  }
}

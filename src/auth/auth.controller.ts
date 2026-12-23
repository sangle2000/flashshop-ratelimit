import { Body, Controller, HttpCode, Post, UnauthorizedException } from "@nestjs/common";

const USERS: Record<string, string> = { an: "123456", binh: "abcdef" };

@Controller("auth")
export class AuthController {
  @Post("login")
  @HttpCode(200)
  login(@Body() dto: { username: string; password: string }) {
    if (USERS[dto?.username] !== dto?.password) {
      throw new UnauthorizedException("Tai khoan hoac mat khau khong dung.");
    }
    return { accessToken: `${dto.username}:free` };
  }

  @Post("send-otp")
  @HttpCode(200)
  sendOtp(@Body() dto: { phone: string }) {
    return { sent: true, phone: dto?.phone };
  }
}

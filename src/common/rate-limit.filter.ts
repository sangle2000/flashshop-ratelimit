import { ArgumentsHost, Catch, ExceptionFilter } from "@nestjs/common";
import { ThrottlerException } from "@nestjs/throttler";

@Catch(ThrottlerException)
export class RateLimitExceptionHandler implements ExceptionFilter {
  catch(exception: ThrottlerException, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse();

    const retryAfter = Number(res.getHeader("Retry-After")) || 60;

    res.status(429).json({
      statusCode: 429,
      errorCode: "RATE_LIMIT_EXCEEDED",
      message: `Bạn thao tác quá nhanh. Vui lòng thử lại sau ${retryAfter} giây.`,
      retryAfterSeconds: retryAfter,
    });
  }
}

import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { APP_FILTER, APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { ShopController } from "./shop/shop.controller";
import { AuthController } from "./auth/auth.controller";
import { FakeAuthMiddleware } from "./common/fake-auth.middleware";
import { HybridThrottlerGuard } from "./common/hybrid-throttler";
import { RateLimitExceptionHandler } from "./common/rate-limit.filter";

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        ttl: 60_000,
        limit: 20,
      },
    ]),
  ],
  controllers: [ShopController, AuthController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: HybridThrottlerGuard,
    },
    {
      provide: APP_FILTER,
      useClass: RateLimitExceptionHandler,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(FakeAuthMiddleware).forRoutes("*");
  }
}

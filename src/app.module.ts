import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { APP_FILTER, APP_GUARD } from "@nestjs/core";
import { ThrottlerModule } from "@nestjs/throttler";
import { ShopController } from "./shop/shop.controller";
import { AuthController } from "./auth/auth.controller";
import { FakeAuthMiddleware } from "./common/fake-auth.middleware";

@Module({
  controllers: [ShopController, AuthController],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(FakeAuthMiddleware).forRoutes("*");
  }
}

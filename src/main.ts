import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { NestExpressApplication } from "@nestjs/platform-express";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ["error", "warn"],
  });

  app.set("trust proxy", true);
  const port = Number(process.env.PORT || 3000);
  await app.listen(port);
  console.log(
    `FlashShop API chay tai http://localhost:${port} (pid ${process.pid})`,
  );
}
bootstrap();

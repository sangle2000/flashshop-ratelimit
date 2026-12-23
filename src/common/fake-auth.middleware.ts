import { Injectable, NestMiddleware } from "@nestjs/common";

@Injectable()
export class FakeAuthMiddleware implements NestMiddleware {
  use(req: any, _res: any, next: () => void) {
    const raw = String(req.headers.authorization || "");
    if (raw.startsWith("Bearer ")) {
      const [sub, plan] = raw.slice(7).split(":");
      if (sub) req.user = { sub, plan: plan === "pro" ? "pro" : "free" };
    }
    next();
  }
}

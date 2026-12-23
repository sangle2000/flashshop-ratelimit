import { Injectable, NestMiddleware } from "@nestjs/common";

// Dang nhap gia lap de tap trung vao rate limit.
// Header: Authorization: Bearer <userId>:<free|pro>   vi du  Bearer an:free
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

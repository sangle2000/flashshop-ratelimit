import { Controller, Get, Post, Param, Req, ConflictException, UnauthorizedException } from "@nestjs/common";

const bought = new Map<string, Set<string>>();

@Controller()
export class ShopController {
  @Get("health")
  health() {
    return { status: "ok" };
  }

  @Get("products")
  products() {
    return [
      { id: 1, name: "Tai nghe", price: 490000 },
      { id: 2, name: "Ban phim co", price: 890000 },
    ];
  }

  @Get("me")
  me(@Req() req: any) {
    if (!req.user) throw new UnauthorizedException();
    return { id: req.user.sub, plan: req.user.plan };
  }

  @Post("flash-sale/:id/buy")
  buy(@Param("id") id: string, @Req() req: any) {
    if (!req.user) throw new UnauthorizedException();
    const set = bought.get(id) ?? new Set<string>();
    bought.set(id, set);
    if (set.has(req.user.sub)) throw new ConflictException("Ban da mua san pham cua chien dich nay roi.");
    set.add(req.user.sub);
    return { ok: true, campaign: id, user: req.user.sub };
  }
}

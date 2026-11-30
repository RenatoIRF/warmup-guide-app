import { PromoCode } from "./PromoCode";

export class AccountService {
  validatePromoCode(code: PromoCode): boolean {
    return code.validate();
  }
}

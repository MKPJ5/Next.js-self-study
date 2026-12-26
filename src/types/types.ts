import { LucideIcon } from "lucide-react";

export default interface CartProp {
  id: string;
  product_name: string;
  product_brand: string;
  product_description: string;
  Product_icon: LucideIcon;
  product_price: number;
}

import CartProp from "../../types/types";
import Button from "../buttons/Button";
import DancingGradient from "../UI/DancingGradient";
import { motion } from "motion/react";
function Cart({ product_name, product_brand, id, Product_icon, product_price }: CartProp) {
  return (
    <div id={id} className="m-2 rounded-md bg-zinc-700 p-3 font-sans md:min-w-md md:p-5">
      <h2 className="text-lg md:text-3xl">{product_name}</h2>
      <p className="text-xs font-light text-gray-300">{product_brand}</p>
      <div className="relative my-2 flex h-36 w-full items-center justify-center overflow-hidden rounded-sm">
        <DancingGradient className="absolute inset-0" colors={["#F4A261", "#D97706", "#855033"]} />
        <motion.div
          animate={{ y: [0, 2, 2, 0], x: [0, -2, 2, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          <Product_icon
            className="relative z-10 max-md:h-[50px] max-md:w-[50px]"
            size={80}
            color="white"
          />
        </motion.div>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-light text-gray-300">${product_price}</span>
        <Button href={`products/${id}`} title="More Info" size="lg" />
      </div>
    </div>
  );
}

export default Cart;

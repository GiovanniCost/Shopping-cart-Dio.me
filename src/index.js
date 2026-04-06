import * as cartService from "./services/cartService.js";
import {createItem} from "./services/item.js";
import * as cart from "./services/cart.js";

const item1 = await createItem( null,"Teclado", 110 ,2);
const item2 = await createItem( null,"Fone", 90, 2);

let myShoppingCart = [];

await cartService.AddItemToCart(myShoppingCart,item1);
await cartService.AddItemToCart(myShoppingCart,item2);

await cartService.RemoveItemToCart(myShoppingCart, item2.id);
await cartService.RemoveItemToCart(myShoppingCart, item1.id);

await cartService.EmptyCart(myShoppingCart);
await cartService.reduceItem(myShoppingCart, item1);


await cart.listInCart(myShoppingCart);
await cart.totalValueCart(myShoppingCart);
import { randomUUID } from 'node:crypto';

async function AddItemToCart(myShoppingCart,item) {

     if (!item.id) {
        item.id = randomUUID(); 
    }
    if(item.quantity < 1){
     console.log(`Quantidade ${item.quantity} inválida. Adicione um número Válido.\n` );
     return;
    };

    let existingItem = myShoppingCart.find(i => i.id === item.id);
   
   if (existingItem) {
     
      existingItem.quantity += item.quantity;
   } else {
        myShoppingCart.push(item);
   }
    
    console.log(`Produto: ${item.name}\nQuantidade: ${item.quantity} \nadicionado(os) ao carrinho com sucesso!!!\n\n`);
};

async function RemoveItemToCart(myShoppingCart,itemId) {
   const searchItemId = String(itemId);

   const index = myShoppingCart.findIndex(item => String(item.id) === searchItemId);
      if (index === -1) {
        console.log(`${itemId.name} não encontrado no carrinho.`);
        return myShoppingCart; 
    }

    const itemName = myShoppingCart[index].name;

    myShoppingCart.splice(index, 1);

    console.log(`Produto "${itemName}" foi removido do carrinho.`);

    return myShoppingCart;
}

async function EmptyCart(myShoppingCart, ) {
   if(myShoppingCart.length === 0 ){
      console.log("Não existem itens no Carrinho.");
      return;
   } else {
      myShoppingCart.length = 0

      console.log("O carrinho está vazio!!");
   }
};



async function reduceItem(myShoppingCart,item) {

    myShoppingCart.find(i => i.id === item.id);
    
    if(item.quantity <= 0){
     console.log(`${item.name} não existe no carrinho.\n` );
     return;
    };
     
    item.quantity -=1;

};

export {AddItemToCart, reduceItem, RemoveItemToCart, EmptyCart};
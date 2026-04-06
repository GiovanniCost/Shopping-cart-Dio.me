async function listInCart (myShoppingCart) {
    
    if(myShoppingCart.length === 0) {
        console.log("Seu Carrinho está Vazio!")
    }else{
        console.log("Bem vindo ao seu Carrinho de Compras!!")
        myShoppingCart.forEach(product => {
            if(product.quantity > 0) {
                console.log(`
            Produto: ${product.name}
            Quantidade: ${product.quantity} 
            Valor dos produtos ${product.partialValue()}
             `);   
            }else {
                console.log(`O item ${product.name} foi excluido do carrinho.`)
            }
                 
        });
    };
} ;

async function totalValueCart(myShoppingCart) { 
      const total = myShoppingCart.reduce((acc, product) => {
        return acc + (product.price * product.quantity);
    }, 0);

    console.log(`\nValor total da compra R$ ${total.toFixed(2)}`);
    return total; 
};

export {listInCart, totalValueCart}

const products = [
    {id:1, name:'Laptop', price:1200},
    {id:2, name:'Phone', price:800}
]

export function fetchProducts(){
    return new Promise((resolve) => {
        setTimeout(()=>{
            resolve(products)
        }, 500)
    })
}
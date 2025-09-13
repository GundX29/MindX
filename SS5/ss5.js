function giai_thua(n){
    let product = 1
    for(let i = n; i >= 1; i--){
        product *= i
    }

    return product
}

let case1 = giai_thua(5)
console.log(case1)
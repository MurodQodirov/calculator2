let ekran = document.querySelector(".ekran")
let hisoblash = document.querySelector(".hisoblash")
let tozalash = document.querySelector(".tozalash")
let tugmalar = document.querySelectorAll("button")

console.log(tugmalar);


for(let i = 0; i < tugmalar.length; i++) {
    console.log(tugmalar[i]);

    tugmalar[i].addEventListener("click", function () {
        let atribut = this.getAttribute("data-num")
        console.log(atribut);
        if(atribut) {
            ekran.value =  ekran.value + atribut
        }
    })
}

hisoblash.addEventListener("click", function () {
    ekran.value = eval(ekran.value)
})

tozalash.addEventListener("click", function () {
    ekran.value = ""
})
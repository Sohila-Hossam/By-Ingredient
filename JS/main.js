let rowFood = document.getElementById("row-food");
let navLink = document.querySelectorAll(".nav-link");
let load = document.getElementById("load");

async function food(foodItem="pizza") {
    let data = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${foodItem}`);
    let result = await data.json();
    console.log(result.recipes);
    display(result.recipes);
    load.classList.add("d-none");
}

food();
function display(res) {
    let box = "";
    for (let i = 0; i < res.length; i++){
        box+=`<div class="col-md-4 col-lg-3 col-food">
                    <div class="card">
                        <img src="${res[i].image_url}" class="card-img-top" alt="...">
                        <div class="card-body d-flex justify-content-center align-items-center text-center">
                            <h5 class="card-title">${res[i].title}</h5>
                        </div>
                    </div>
                </div>`
    }
    rowFood.innerHTML = box;
}

navLink.forEach(function (btn) {
    btn.addEventListener("click", function () {
        food(btn.innerHTML);
        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");
    })
})


const articles = [
"Why Every CS Student Should Build Real Projects",
"Learning React Through Small Applications",
"How Learning Java Improved My Problem Solving Skills",
"Understanding Database Concepts for Beginners",
"Why Responsive Web Design Matters in 2026"
];

const input =
document.getElementById("searchInput");

const suggestions =
document.getElementById("suggestions");

input.addEventListener("keyup", function(){

    let value =
    input.value.toLowerCase();

    suggestions.innerHTML = "";

    if(value === ""){
        suggestions.style.display = "none";
        return;
    }

    let filtered =
    articles.filter(article =>
    article.toLowerCase().includes(value));

    filtered.forEach(article => {

        let div =
        document.createElement("div");

        div.innerText = article;

        div.onclick = function(){

            input.value = article;

            suggestions.style.display =
            "none";
        };

        suggestions.appendChild(div);

    });

    suggestions.style.display = "block";

});

document.getElementById("darkBtn")
.addEventListener("click", function(){

    document.body.classList.toggle("dark");

});

const likes =
document.querySelectorAll(".likeBtn");

likes.forEach(btn => {

    btn.addEventListener("click", function(){

        let count =
        this.nextElementSibling;

        count.innerText =
        parseInt(count.innerText) + 1;

    });

});
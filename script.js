 


function showPage(pageNumber){

    document.querySelectorAll(".page").forEach(page=>{
        page.classList.remove("active");
    });

    document.getElementById("page" + pageNumber)
    .classList.add("active");

    currentPage = pageNumber;

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}


// قلوب متحركة

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "🤍";

    heart.style.left = Math.random()*100 + "%";
    heart.style.animationDuration =
    (Math.random()*3 + 3) + "s";

    document.querySelector(".hearts")
    .appendChild(heart);


    setTimeout(()=>{
        heart.remove();
    },6000);

}


setInterval(createHeart,500);
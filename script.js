const reveals = document.querySelectorAll(".reveal");

function revealSection() {
    reveals.forEach((section) => {
        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if(top < windowHeight - 100){
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSection);
revealSection();

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        let top = window.scrollY;
        let offset = section.offsetTop - 200;
        let height = section.offsetHeight;
        let id = section.getAttribute("id");

        if(top >= offset && top < offset + height){
            document.querySelectorAll(".nav-link").forEach(link=>{
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(`a[href="#${id}"]`);
            if(activeLink){
                activeLink.classList.add("active");
            }
        }
    });
});

const images = document.querySelectorAll(".card-img img");

images.forEach(img => {
    img.addEventListener("click", () => {

        const popup = document.createElement("div");
        popup.classList.add("popup");

        popup.innerHTML = `
            <span class="close">&times;</span>
            <img src="${img.src}">
        `;

        document.body.appendChild(popup);

        popup.querySelector(".close").onclick = () => {
            popup.remove();
        };

        popup.onclick = () => {
            popup.remove();
        };
    });
});

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const update = () => {

        const target = +counter.dataset.target;
        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){
            counter.innerText =
            Math.ceil(current + increment);

            setTimeout(update,20);
        }
        else{
            counter.innerText = target;
        }
    };

    update();
});

window.addEventListener("scroll", () => {

    let scrollTop =
    document.documentElement.scrollTop;

    let height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    let progress =
    (scrollTop / height) * 100;

    document.getElementById("progressBar")
    .style.width = progress + "%";
});

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){
        topBtn.style.display = "block";
    }
    else{
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});
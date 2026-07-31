const words=[
    "Frontend Developer",
    "React Developer",
    "JavaScript Engineer",
    "UI Engineer",
    "Problem Solver"
];

let wordIndex=0;
let charIndex=0;
let deleting=false;

const typing=document.getElementById("typing");

function type(){

    const current=words[wordIndex];

    if(!deleting){

        typing.textContent=current.substring(0,charIndex++);

        if(charIndex>current.length){

            deleting=true;

            setTimeout(type,1500);

            return;

        }

    }else{

        typing.textContent=current.substring(0,charIndex--);

        if(charIndex===0){

            deleting=false;

            wordIndex=(wordIndex+1)%words.length;

        }

    }

    setTimeout(type,deleting?60:120);

}

type();

/* ==========================
   ABOUT COUNTERS
========================== */

const counters=document.querySelectorAll(".counter");

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            counters.forEach(counter=>{

                const target=+counter.dataset.target;

                let current=0;

                const increment=target/80;

                const updateCounter=()=>{

                    if(current<target){

                        current+=increment;

                        counter.innerText=Math.ceil(current);

                        requestAnimationFrame(updateCounter);

                    }else{

                        counter.innerText=target+"+";

                    }

                };

                updateCounter();

            });

            observer.disconnect();

        }

    });

},{threshold:.5});

observer.observe(document.querySelector(".about"));

/*==========================
ELEMENTS
===========================*/

const navbar=document.querySelector(".navbar");

const progressBar=document.getElementById("progress-bar");

const loader=document.getElementById("loader");

const hamburger=document.querySelector(".hamburger-btn");

const navLinks=document.querySelector(".nav-links");

const navItems=document.querySelectorAll(".nav-links a");

const backTop=document.querySelector(".back-to-top");

/*==========================
LOADER
===========================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.classList.add("hide");

},1200);

});

/*==========================
MOBILE MENU
===========================*/

hamburger.addEventListener("click",()=>{

navLinks.classList.toggle("open");

});

/*==========================
CLOSE MENU
===========================*/

navItems.forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("open");

});

});

/*==========================
SCROLL EVENTS
===========================*/

window.addEventListener("scroll",()=>{

/* Sticky */

if(window.scrollY>80){

navbar.classList.add("scrolled");

}else{

navbar.classList.remove("scrolled");

}

/* Progress */

const scrollTop=document.documentElement.scrollTop;

const scrollHeight=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const progress=(scrollTop/scrollHeight)*100;

progressBar.style.width=progress+"%";

/* Back To Top */

if(window.scrollY>600){

backTop.classList.add("show");

}else{

backTop.classList.remove("show");

}

});

/*==========================
ACTIVE LINKS
===========================*/

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

const height=section.clientHeight;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/*==========================
SMOOTH SCROLL
===========================*/

navItems.forEach(link=>{

link.addEventListener("click",e=>{

e.preventDefault();

const target=document.querySelector(link.getAttribute("href"));

target.scrollIntoView({

behavior:"smooth"

});

});

});

const videos = document.querySelectorAll(".project-video");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        const video = entry.target;

        if (entry.isIntersecting) {

            video.play().catch(() => {});

        } else {

            video.pause();

        }

    });

}, {
    threshold: 0.55
});

videos.forEach(video => {

    observer.observe(video);

    video.addEventListener("mouseenter", () => {

        video.currentTime = 0;

        video.play();

    });

    video.addEventListener("mouseleave", () => {

        video.pause();

    });

});

const projects = document.querySelectorAll(".project-showcase");

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

projects.forEach(card=>{

    observer.observe(card);

});

const videos = document.querySelectorAll(".project-video");

videos.forEach(video=>{

    const wrapper = video.closest(".project-video-wrapper");

    const playBtn = wrapper.querySelector(".play-btn");

    const progress = wrapper.querySelector(".video-progress span");

    wrapper.addEventListener("mouseenter",()=>{

        video.currentTime=0;

        video.play();

    });

    wrapper.addEventListener("mouseleave",()=>{

        video.pause();

    });

    wrapper.addEventListener("click",()=>{

        if(video.paused){

            video.play();

        }else{

            video.pause();

        }

    });

    video.addEventListener("play",()=>{

        playBtn.classList.add("hide");

    });

    video.addEventListener("pause",()=>{

        playBtn.classList.remove("hide");

    });

    video.addEventListener("timeupdate",()=>{

        const percent=(video.currentTime/video.duration)*100;

        progress.style.width=percent+"%";

    });

});
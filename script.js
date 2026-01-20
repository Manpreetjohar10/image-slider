const slides = [
  { src: "images/img1.png", caption: "Learn modern web development skills" },
  { src: "images/img2.png", caption: "Build real-world projects" },
  { src: "images/img3.png", caption: "Grow your technical confidence" },
  { src: "images/img4.png", caption: "Prepare for internships and jobs" },
  { src: "images/img5.png", caption: "Succeed with Unified Mentor" }
];

let currentIndex = 0;
let interval;

const img = document.getElementById("slider-image");
const caption = document.getElementById("caption");
const dots = document.getElementById("dots");
const slider = document.getElementById("slider");

function showSlide(index) {
  img.src = slides[index].src;
  caption.textContent = slides[index].caption;
  document.querySelectorAll(".dot").forEach(d => d.classList.remove("active"));
  dots.children[index].classList.add("active");
}

function nextImage() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
}

function start() {
  interval = setInterval(nextImage, 4000);
}

function stop() {
  clearInterval(interval);
}

slides.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.className = "dot";
  dot.onclick = () => {
    currentIndex = i;
    showSlide(currentIndex);
  };
  dots.appendChild(dot);
});

slider.addEventListener("mouseenter", stop);
slider.addEventListener("mouseleave", start);

showSlide(currentIndex);
start();

/* =============================================
   Adil Ansari Portfolio - JavaScript
   ============================================= */

/* ── Mobile Menu Toggle ── */
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn) {
    menuBtn.addEventListener('click', function () {
        mobileMenu.classList.toggle('hidden');
    });
}

/* ── Back to Top Button ── */
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
        backToTop.classList.remove('opacity-0', 'invisible');
        backToTop.classList.add('opacity-100', 'visible');
    } else {
        backToTop.classList.add('opacity-0', 'invisible');
        backToTop.classList.remove('opacity-100', 'visible');
    }
});

if (backToTop) {
    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* =============================================
   LIGHTBOX - Project Image Gallery
   =============================================

   Har project ke liye images add karo neeche.
   Jitni chahiye utni { src, alt } objects add kar sakte ho.
   Badge automatically update ho jayega.
*/

var project1Images = [
    { src: 'Instagram.jpg', alt: 'Instagram & Facebook Ads Dashboard 1' },
    { src: 'Facebook.jpg', alt: 'Instagram & Facebook Ads Dashboard 2' }
    /* Nayi image add karo:
    ,{ src: 'your-image2.jpg', alt: 'Screenshot 2' }
    ,{ src: 'your-image3.jpg', alt: 'Screenshot 3' } */
];

var project2Images = [
    { src: 'hopital 1.jpg', alt: 'Task App Screenshot 1' },
    { src: 'hospital 2.jpg', alt: 'Task App Screenshot 2' },
    { src: 'hospital 3.jpg', alt: 'Task App Screenshot 3' }
    /* ,{ src: 'your-image2.jpg', alt: 'Screenshot 2' } */
];

var project3Images = [
    { src: 'zepto 1.jpg', alt: 'Weather Dashboard Screenshot 1' },
    { src: 'zepto 2.jpg', alt: 'Weather Dashboard Screenshot 2' },
     { src: 'zepto 3.jpg', alt: 'Weather Dashboard Screenshot 3' },
      { src: 'zepto 4.jpg', alt: 'Weather Dashboard Screenshot 4' }
    /* ,{ src: 'your-image2.jpg', alt: 'Screenshot 2' } */
];

var project4Images = [
    { src: 'credit card 1.jpg', alt: 'Project 4 Screenshot 1' },
    { src: 'credit card 2.jpg', alt: 'Project 4 Screenshot 2' }
  
    /* ,{ src: 'your-image2.jpg', alt: 'Screenshot 2' } */
];

var project5Images = [
    { src: 'ai 1.jpg', alt: 'Project 5 Screenshot 1' },
    { src: 'ai 2.jpg', alt: 'Project 5 Screenshot 2' },
    { src: 'ai 3.jpg', alt: 'Project 5 Screenshot 3' },
    { src: 'ai 4.jpg', alt: 'Project 5 Screenshot 4' }
];

var project6Images = [
    { src: 'project6-1.jpg', alt: 'Project 6 Screenshot 1' },
    { src: 'project6-2.jpg', alt: 'Project 6 Screenshot 2' },
    { src: 'project6-3.jpg', alt: 'Project 6 Screenshot 3' }
    /* ,{ src: 'your-image2.jpg', alt: 'Screenshot 2' } */
];


/* ── Auto-update Photo Badges ── */
document.getElementById('badge1').textContent = project1Images.length + (project1Images.length === 1 ? ' photo' : ' photos');
document.getElementById('badge2').textContent = project2Images.length + (project2Images.length === 1 ? ' photo' : ' photos');
document.getElementById('badge3').textContent = project3Images.length + (project3Images.length === 1 ? ' photo' : ' photos');
document.getElementById('badge4').textContent = project4Images.length + (project4Images.length === 1 ? ' photo' : ' photos');
document.getElementById('badge5').textContent = project5Images.length + (project5Images.length === 1 ? ' photo' : ' photos');
document.getElementById('badge6').textContent = project6Images.length + (project6Images.length === 1 ? ' photo' : ' photos');


/* ── Lightbox Logic ── */
var currentImgs = [];
var currentIndex = 0;

function openLightbox(imgs, index) {
    currentImgs = imgs;
    currentIndex = index;
    updateLightbox();
    document.getElementById('lightbox').classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

function changeImg(dir) {
    currentIndex = (currentIndex + dir + currentImgs.length) % currentImgs.length;
    updateLightbox();
}

function updateLightbox() {
    document.getElementById('lb-img').src = currentImgs[currentIndex].src;
    document.getElementById('lb-img').alt = currentImgs[currentIndex].alt;
    document.getElementById('lb-counter').textContent = (currentIndex + 1) + ' / ' + currentImgs.length;
}

function handleOverlayClick(e) {
    if (e.target === document.getElementById('lightbox')) closeLightbox();
}

document.addEventListener('keydown', function (e) {
    if (!document.getElementById('lightbox').classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') changeImg(-1);
    if (e.key === 'ArrowRight') changeImg(1);
});
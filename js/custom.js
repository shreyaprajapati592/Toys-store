const swiper = new Swiper(".new-arrivals-swiper", {
  slidesPerView: 4,
  spaceBetween: 40,
  loop: true,
  navigation: {
    prevEl: ".pre-arrow",
    nextEl: ".next-arrow",
  },
  breakpoints: {
    1024: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    480: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    375: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    0: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
  },
});

const insta = new Swiper(".insta-swiper", {
  slidesPerView: 5,
  spaceBetween: 20,
  loop: true,
  speed: 4000,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  breakpoints: {
    1024: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    480: {
      slidesPerView: 3,
      spaceBetween: 10,
    },
    375: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    0: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
  },
});

$(document).ready(function () {
  // Initially show the first section and hide others
  $(".popular-kids-middle").hide();
  $(".popular-kids-middle").first().show();

  $(".tab-btn").click(function (e) {
    e.preventDefault();

    // Remove active class from all tabs
    $(".tab-btn").removeClass("active");
    $(this).addClass("active");

    // Find index of clicked tab
    var index = $(this).parent().index();

    // Hide all content sections and show the matching one
    $(".popular-kids-middle").hide();
    $(".popular-kids-middle").eq(index).show();
  });
});

const hamburger = document.querySelector(".mobileicon");
const navMenu = document.querySelector(".navbar-menu ul");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");

  if (navMenu.classList.contains("active")) {
    document.body.classList.add("no-scroll");
  } else {
    document.body.classList.remove("no-scroll");
  }
});

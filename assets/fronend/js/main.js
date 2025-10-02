const swiperEl = document.querySelector('.Swipr_Categories');
Object.assign(swiperEl, {
  breakpoints: {
    0: { slidesPerView: 2 },   // موبايل
    768: { slidesPerView: 5 }  // تابلت وبي سي
  }
});
swiperEl.initialize();
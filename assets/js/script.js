const mukafatlarSlayderi = new Swiper(".mukafatlarSwiper", {
    slidesPerView:5,
   
  
    pagination: {
        el:".swiper-pagination",
        clickable:true
    },

    breakpoints: {
        320: {
            slidesPerView:1
        },

        768: {
            slidesPerView:3
        },

        991: {
            slidesPerView:5
        }
    }
})
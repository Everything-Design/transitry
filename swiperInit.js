function initSwiper(
  swiperClassName,
  spaceBetween,
  navigationNext = null,
  navigationPrev = null,
  breakpoints = {}
) {
  const swiper = new Swiper(swiperClassName, {
    grabCursor: true,
    spaceBetween: spaceBetween,
    keyboard: true,
    a11y: {
      enabled: true,
      slideRole: "listitem",
    },
    mousewheel: {
      forceToAxis: true,
      sensitivity: 0.25,
    },
    ...(navigationNext && navigationPrev
      ? {
          navigation: {
            nextEl: navigationNext,
            prevEl: navigationPrev,
          },
        }
      : {}),
    breakpoints: breakpoints,
  });

  return swiper;
}

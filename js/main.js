var containerEl = document.querySelector('.mixitup');
  var mixer = mixitup(containerEl, {
      animation: {
        effects: 'fade scale(0.5)'
      },
      selectors: {
        target: '.mix',
        control: '[data-mixitup-control]'
      }
  });
  
  $('[data-fancybox="gallery"]').fancybox({
     buttons: [
      "zoom",
      "thumbs",
      "close"
    ]
  });
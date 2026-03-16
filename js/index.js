class DestinationSlider extends HTMLElement {
  constructor() {
    super();
    this.slickInitialized = false;
  }

  connectedCallback() {
    this.sliderWrap = $(this).find('.featured-destinations__slider-wrap');
    
    // Listen to resize to handle mobile/desktop states for Slick
    window.addEventListener('resize', this.handleResize.bind(this));
    this.handleResize(); // Initial check
  }

  disconnectedCallback() {
    window.removeEventListener('resize', this.handleResize.bind(this));
    this.destroySlick();
  }

  handleResize() {
    const isMobile = window.innerWidth <= 990;

    if (isMobile && !this.slickInitialized) {
      this.initSlick();
    } else if (!isMobile && this.slickInitialized) {
      this.destroySlick();
    }
  }

  initSlick() {
    if (this.slickInitialized) return;

    this.sliderWrap.slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
      infinite: true,
      autoplay: false,
      adaptiveHeight: true,
    });
    
    this.slickInitialized = true;
  }

  destroySlick() {
    if (!this.slickInitialized) return;

    this.sliderWrap.slick('unslick');
    this.slickInitialized = false;
  }
}

customElements.define('destination-slider', DestinationSlider);
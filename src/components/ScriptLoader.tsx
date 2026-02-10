"use client";

import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

declare global {
    interface Window {
        jQuery: any;
        $: any;
        WOW: any;
        Odometer: any;
    }
}

export default function ScriptLoader() {
    const { t } = useLanguage();
    useEffect(() => {
        // Script'ler yüklendikten sonra initialize et
        const initializeScripts = () => {
            if (typeof window !== "undefined" && window.jQuery) {
                const $ = window.jQuery;

                // WOW.js animation initialize
                if (window.WOW) {
                    new window.WOW({
                        boxClass: 'wow',
                        animateClass: 'animated',
                        offset: 0,
                        mobile: true,
                        live: true
                    }).init();
                }

                // Slick Slider initialize
                if ($.fn.slick) {
                    $('.cs_slider_container').each(function (this: any) {
                        const $slider = $(this);
                        const autoplay = $slider.data('autoplay') || 0;
                        const loop = $slider.data('loop') || 1;
                        const speed = $slider.data('speed') || 600;
                        const center = $slider.data('center') || 0;
                        const variableWidth = $slider.data('variable-width') || 0;
                        const slidesPerView = $slider.data('slides-per-view') || 'responsive';

                        if (!$slider.hasClass('slick-initialized')) {
                            if (slidesPerView === 'responsive') {
                                const xsSlides = $slider.data('xs-slides') || 1;
                                const smSlides = $slider.data('sm-slides') || 2;
                                const mdSlides = $slider.data('md-slides') || 3;
                                const lgSlides = $slider.data('lg-slides') || 4;
                                const addSlides = $slider.data('add-slides') || 1;

                                $slider.find('.cs_slider_wrapper').slick({
                                    autoplay: autoplay === 1,
                                    autoplaySpeed: 3000,
                                    speed: speed,
                                    infinite: loop === 1,
                                    centerMode: center === 1,
                                    variableWidth: variableWidth === 1,
                                    arrows: false,
                                    dots: false,
                                    slidesToShow: lgSlides,
                                    slidesToScroll: addSlides,
                                    responsive: [
                                        {
                                            breakpoint: 1200,
                                            settings: {
                                                slidesToShow: mdSlides,
                                            }
                                        },
                                        {
                                            breakpoint: 992,
                                            settings: {
                                                slidesToShow: smSlides,
                                            }
                                        },
                                        {
                                            breakpoint: 768,
                                            settings: {
                                                slidesToShow: xsSlides,
                                            }
                                        }
                                    ]
                                });
                            }
                        }
                    });
                }

                // Slider Arrow Navigation
                $('.cs_slider_arrows').each(function (this: any) {
                    const $arrows = $(this);
                    const $slider = $arrows.closest('.cs_slider').find('.cs_slider_container .cs_slider_wrapper');

                    $arrows.find('.cs_left_arrow').on('click', function () {
                        $slider.slick('slickPrev');
                    });

                    $arrows.find('.cs_right_arrow').on('click', function () {
                        $slider.slick('slickNext');
                    });
                });

                // Rating Stars Display
                $('.cs_rating').each(function (this: any) {
                    const $rating = $(this);
                    const ratingValue = $rating.data('rating') || 0;
                    const percentage = (ratingValue / 5) * 100;
                    $rating.find('.cs_rating_percentage').css('width', percentage + '%');
                });

                // Social Buttons Toggle (for team members)
                $('.cs_social_btns .cs_share').on('click', function (this: any, e: any) {
                    e.preventDefault();
                    $(this).parent().toggleClass('active');
                });

                // Accordion functionality
                $('.cs_accordian_head').on('click', function (this: any) {
                    const $accordian = $(this).parent();
                    const $accordianBody = $accordian.find('.cs_accordian_body');

                    if ($accordian.hasClass('active')) {
                        $accordian.removeClass('active');
                        $accordianBody.slideUp();
                    } else {
                        $('.cs_accordian.active .cs_accordian_body').slideUp();
                        $('.cs_accordian.active').removeClass('active');
                        $accordian.addClass('active');
                        $accordianBody.slideDown();
                    }
                });

                // Sticky Header
                $(window).on('scroll', function () {
                    if ($(window).scrollTop() > 100) {
                        $('.cs_sticky_header').addClass('cs_gescout_sticky');
                    } else {
                        $('.cs_sticky_header').removeClass('cs_gescout_sticky');
                    }
                });

                // Scroll to top
                $('.cs_scrollup').on('click', function (e: any) {
                    e.preventDefault();
                    $('html, body').animate({ scrollTop: 0 }, 800);
                });

                // Show scroll button
                $(window).on('scroll', function () {
                    if ($(window).scrollTop() > 300) {
                        $('.cs_scrollup').addClass('cs_scrollup_show');
                    } else {
                        $('.cs_scrollup').removeClass('cs_scrollup_show');
                    }
                });

                // Video popup
                if ($.fn.magnificPopup) {
                    $('.cs_video_open').magnificPopup({
                        type: 'iframe',
                        mainClass: 'mfp-fade',
                        removalDelay: 160,
                        preloader: false,
                        fixedContentPos: false
                    });
                }

                // Select2
                if ($.fn.select2) {
                    $('.cs_select').each(function (this: any) {
                        const $this = $(this);
                        const placeholder = $this.data('placeholder') || t('nav.select') || 'Seçiniz';

                        $this.select2({
                            placeholder: placeholder,
                            minimumResultsForSearch: -1,
                            width: '100%'
                        });
                    });
                }

                // Datepicker
                if ($.fn.datepicker) {
                    $('.cs_date').datepicker({
                        dateFormat: 'dd MM yy',
                        changeMonth: true,
                        changeYear: true
                    });
                }

                // Timepicker
                if ($.fn.timepicker) {
                    $('.cs_time').timepicker({
                        timeFormat: 'h:mm p',
                        interval: 30,
                        minTime: '9:00am',
                        maxTime: '6:00pm',
                        startTime: '9:00am',
                        dynamic: false,
                        dropdown: true,
                        scrollbar: true
                    });
                }

                // Odometer counter
                if ($.fn.waypoint && window.Odometer) {
                    $('.odometer').each(function (this: any) {
                        const $this = $(this);
                        const countTo = $this.data('count-to') || 0;

                        $this.waypoint(function () {
                            const odometer = new window.Odometer({
                                el: $this[0],
                                value: 0,
                                format: 'd'
                            });
                            odometer.update(countTo);
                        }, {
                            offset: '80%',
                            triggerOnce: true
                        });
                    });
                }

                // Background image from data-src
                $('[data-src]').each(function (this: any) {
                    const $this = $(this);
                    const bgImage = $this.data('src');
                    if (bgImage) {
                        $this.css('background-image', `url(${bgImage})`);
                    }
                });
            }
        };

        // Script'lerin yüklenmesini bekle
        const checkAndInit = () => {
            const $ = window.jQuery;
            // Tüm gerekli kütüphanelerin yüklendiğini kontrol et
            if (window.jQuery && window.WOW && $.fn && $.fn.waypoint) {
                console.log('All scripts loaded, initializing...');
                initializeScripts();
            } else {
                console.log('Waiting for scripts...', {
                    jQuery: !!window.jQuery,
                    WOW: !!window.WOW,
                    waypoint: !!($.fn && $.fn.waypoint)
                });
                setTimeout(checkAndInit, 200);
            }
        };

        // Biraz daha bekle ki tüm script'ler yüklensin
        const timer = setTimeout(() => {
            checkAndInit();
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    return null;
}

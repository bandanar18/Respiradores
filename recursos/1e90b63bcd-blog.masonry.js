/*
 * Blog Grid
 */
(function ($) {
    "use strict";

    var $window = $(window);
    var $wrapper = $('.blog-articles');
    var isotopeInit;

    if ($('body').hasClass('rtl')) {
        isotopeInit = function () {
            $wrapper.isotope({
                isOriginLeft: false,
                layoutMode: 'fitRows',
                columnWidth: 'article.post',
                percentPosition: true,
                fitWidth: true
            });
            jQuery.fn.matchHeight._update();
        };
    } else {
        isotopeInit = function () {
            $wrapper.isotope({
                layoutMode: 'fitRows',
                columnWidth: 'article.post',
                percentPosition: true,
                fitWidth: true
            });
            jQuery.fn.matchHeight._update();
        };
    }

    $('article.post img').imagesLoaded(function () {
        isotopeInit();
        $window.on('load', isotopeInit);
        $window.on('resize', isotopeInit);
    });

})(jQuery);
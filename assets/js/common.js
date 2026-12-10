// aHR0cHM6Ly9naXRodWIuY29tL2x1b3N0MjYvYWNhZGVtaWMtaG9tZXBhZ2U=
$(function () {
    lazyLoadOptions = {
        scrollDirection: 'vertical',
        effect: 'fadeIn',
        effectTime: 300,
        placeholder: "",
        onError: function(element) {
            console.log('[lazyload] Error loading ' + element.data('src'));
        },
        afterLoad: function(element) {
            if (element.is('img')) {
                // remove background-image style
                element.css('background-image', 'none');
            } else if (element.is('div')) {
                // set the style to background-size: cover; 
                element.css('background-size', 'cover');
                element.css('background-position', 'center');
            }
        }
    }

    $('img.lazy, div.lazy:not(.always-load)').Lazy({visibleOnly: true, ...lazyLoadOptions});
    $('div.lazy.always-load').Lazy({visibleOnly: false, ...lazyLoadOptions});

    $('[data-toggle="tooltip"]').tooltip()

    var $grid = $('.grid');
    if ($grid.length && $.fn.masonry) $grid.masonry({
        "percentPosition": true,
        "itemSelector": ".grid-item",
        "columnWidth": ".grid-sizer"
    });
    // layout Masonry after each image loads
    if ($grid.length && $.fn.imagesLoaded && $.fn.masonry) $grid.imagesLoaded().progress(function () {
        $grid.masonry('layout');
    });

    if ($grid.length && $.fn.masonry) $(".lazy").on("load", function () {
        $grid.masonry('layout');
    });

    function updateAbstractToggles() {
        $('.publication-abstract').each(function () {
            var $abstract = $(this);
            var $toggle = $abstract.next('.abstract-toggle');
            if (!$toggle.length || !$abstract.is(':visible')) return;
            var truncated = $abstract.hasClass('expanded') || this.scrollHeight > this.clientHeight + 1;
            $toggle.toggleClass('d-none', !truncated);
        });
    }

    $(document).on('click', '.abstract-toggle', function () {
        var $abstract = $(this).prev('.publication-abstract');
        var expanded = $abstract.toggleClass('expanded').hasClass('expanded');
        $(this).html(expanded ? '<span class="lang-en">Show less</span><span class="lang-zh" lang="zh-CN">收起摘要</span>' : '<span class="lang-en">Read more</span><span class="lang-zh" lang="zh-CN">展开摘要</span>');
    });

    updateAbstractToggles();

    var abstractResizeTimer;
    $(window).on('resize', function () {
        clearTimeout(abstractResizeTimer);
        abstractResizeTimer = setTimeout(updateAbstractToggles, 150);
    });
})

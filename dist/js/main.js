(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
        spinner();

    // Brand logo
    $('.navbar-brand').each(function () {
        $(this).html('<img src="img/logo1-transparent.png" alt="Planéta Levoča">');
    });
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.navbar').addClass('sticky-top shadow-sm');
        } else {
            $('.navbar').removeClass('sticky-top shadow-sm');
        }
    });
    
    
    // Dropdown on click only (removed hover functionality)
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });
        console.log($videoSrc);

        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
        })

        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc);
        })
    });


    // Testimonials carousel
    // Neinicializovať na testimonial.html, tam to robí google-reviews.js
    if (window.location.pathname.indexOf('testimonial.html') === -1) {
        $(".testimonial-carousel").owlCarousel({
            autoplay: true,
            smartSpeed: 1000,
            center: true,
            margin: 24,
            dots: true,
            loop: true,
            nav : false,
            responsive: {
                0:{
                    items:1
                },
                768:{
                    items:2
                },
                992:{
                    items:3
                }
            }
        });
    }
    
})(jQuery);


// Vianočný benefičný koncert 25.12. - Pop-up plagát (aktívny automaticky do 25.12.2026 23:59)
(function () {
    "use strict";

    // Nezobrazovať v administrácii
    if (window.location.pathname.indexOf('admin-menu') !== -1) {
        return;
    }

    // Automatické ukončenie zobrazovania po 25.12.2026 23:59
    var expiryDate = new Date('2026-12-25T23:59:59+01:00');
    if (new Date() > expiryDate) {
        return;
    }

    var storageKey = 'planeta_xmas_concert_2026_seen';
    var isReload = false;
    try {
        var navEntries = window.performance && window.performance.getEntriesByType
            ? window.performance.getEntriesByType('navigation')
            : null;
        if (navEntries && navEntries.length > 0 && navEntries[0].type === 'reload') {
            isReload = true;
        } else if (window.performance && window.performance.navigation && window.performance.navigation.type === 1) {
            isReload = true;
        }
    } catch (e) {}

    try {
        if (!isReload && sessionStorage.getItem(storageKey) === '1') {
            return;
        }
    } catch (e) {}

    function showConcertPopup() {
        if (document.getElementById('xmasPosterOverlay')) {
            return;
        }

        var style = document.createElement('style');
        style.id = 'xmas-poster-popup-style';
        style.textContent =
            '#xmasPosterOverlay {' +
                'position: fixed;' +
                'top: 0; left: 0; right: 0; bottom: 0;' +
                'width: 100%; height: 100%;' +
                'box-sizing: border-box;' +
                'z-index: 100000;' +
                'background: rgba(7, 9, 14, 0.85);' +
                'backdrop-filter: blur(5px);' +
                '-webkit-backdrop-filter: blur(5px);' +
                'display: flex;' +
                'align-items: flex-start;' +
                'justify-content: center;' +
                'overflow-y: auto;' +
                'padding: 24px 18px;' +
                'opacity: 0;' +
                'visibility: hidden;' +
                'transition: opacity 0.28s ease, visibility 0.28s ease;' +
            '}' +
            '#xmasPosterOverlay.is-open {' +
                'opacity: 1;' +
                'visibility: visible;' +
            '}' +
            '.xmas-poster-dialog {' +
                'position: relative;' +
                'width: min(660px, 88vw);' +
                'margin: auto;' +
                'flex-shrink: 0;' +
                'line-height: 0;' +
                'transform: scale(0.95);' +
                'transition: transform 0.28s ease;' +
            '}' +
            '#xmasPosterOverlay.is-open .xmas-poster-dialog {' +
                'transform: scale(1);' +
            '}' +
            '.xmas-poster-img {' +
                'display: block;' +
                'width: 100%;' +
                'height: auto;' +
                'border-radius: 10px;' +
                'box-shadow: 0 24px 64px rgba(0, 0, 0, 0.88), 0 0 0 1px rgba(229, 181, 90, 0.38);' +
            '}' +
            '.xmas-poster-close {' +
                'position: absolute;' +
                'top: -14px;' +
                'right: -14px;' +
                'width: 42px;' +
                'height: 42px;' +
                'border-radius: 50%;' +
                'background: #0B0D12;' +
                'color: #F8F6F1;' +
                'border: 2px solid #E5B55A;' +
                'font-size: 26px;' +
                'font-family: Arial, sans-serif;' +
                'font-weight: 400;' +
                'line-height: 1;' +
                'display: flex;' +
                'align-items: center;' +
                'justify-content: center;' +
                'cursor: pointer;' +
                'z-index: 4;' +
                'padding: 0;' +
                'box-shadow: 0 6px 18px rgba(0, 0, 0, 0.75);' +
                'transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;' +
            '}' +
            '.xmas-poster-close:hover {' +
                'background: #E5B55A;' +
                'color: #0B0D12;' +
                'transform: scale(1.07);' +
            '}' +
            '@media (max-width: 640px) {' +
                '#xmasPosterOverlay { padding: 14px; align-items: center; overflow-y: hidden; }' +
                '.xmas-poster-dialog {' +
                    'width: min(100%, calc((100vh - 32px) * 0.707));' +
                    'width: min(100%, calc((100dvh - 32px) * 0.707));' +
                '}' +
                '.xmas-poster-img { border-radius: 8px; }' +
                '.xmas-poster-close {' +
                    'top: -16px;' +
                    'right: -6px;' +
                    'width: 38px;' +
                    'height: 38px;' +
                    'font-size: 24px;' +
                    'background: #0B0D12;' +
                '}' +
            '}';
        document.head.appendChild(style);

        var overlay = document.createElement('div');
        overlay.id = 'xmasPosterOverlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Vianočný benefičný koncert Planéta Levoča');

        var dialog = document.createElement('div');
        dialog.className = 'xmas-poster-dialog';

        var closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'xmas-poster-close';
        closeBtn.setAttribute('aria-label', 'Zavrieť plagát');
        closeBtn.title = 'Zavrieť';
        closeBtn.innerHTML = '&times;';

        var img = document.createElement('img');
        img.className = 'xmas-poster-img';
        img.src = 'img/vianocny-koncert-2026.jpg';
        img.alt = 'Vianočný benefičný koncert 25. 12. o 18:00 - Planéta Levoča a Kamil Bartko pre Števa Bendžalu';

        dialog.appendChild(closeBtn);
        dialog.appendChild(img);
        overlay.appendChild(dialog);

        var prevOverflow = document.body.style.overflow;

        function closePopup() {
            try {
                sessionStorage.setItem(storageKey, '1');
            } catch (e) {}
            overlay.classList.remove('is-open');
            document.body.style.overflow = prevOverflow || '';
            document.removeEventListener('keydown', onKeyDown);
            setTimeout(function () {
                if (overlay && overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
            }, 300);
        }

        function onKeyDown(e) {
            if (e.key === 'Escape' || e.keyCode === 27) {
                closePopup();
            }
        }

        closeBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            closePopup();
        });

        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) {
                closePopup();
            }
        });

        document.addEventListener('keydown', onKeyDown);

        function reveal() {
            if (!overlay.parentNode) {
                document.body.appendChild(overlay);
                document.body.style.overflow = 'hidden';
                requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                        overlay.classList.add('is-open');
                    });
                });
            }
        }

        if (img.complete) {
            reveal();
        } else {
            img.addEventListener('load', reveal);
            img.addEventListener('error', function () {
                // Ak by sa obrázok nenačítal, neblokovať stránku
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', showConcertPopup);
    } else {
        showConcertPopup();
    }
})();


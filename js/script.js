$(document).ready(function () {
    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('header').toggleClass('toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('header').removeClass('toggle');
        if ($(window).scrollTop() > 0) {
            $('.top').show();
        }
        else {
            $('.top').hide();
        }
    });
    
    // Highlight active nav link on click
    $('header .navbar a').on('click', function () {
        $('header .navbar a').removeClass('active'); // Remove from all
        $(this).addClass('active'); // Add to clicked one
    });

    // smooth scrolling
    $('a[href*="#"]').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top,
        },
            500,
            'linear'
        );
    });
});
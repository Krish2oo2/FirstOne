window.onload = function() {
    let slideIndex = 0;
    showSlides();

    function showSlides() {
        let slides = document.getElementsByClassName("mySlides");

        // Hide all slides
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        // Increment slide index and reset if needed
        slideIndex++;
        if (slideIndex > slides.length) { slideIndex = 1; }

        // Display the current slide
        slides[slideIndex - 1].style.display = "block";

        // Automatic slideshow
        setTimeout(showSlides, 5000);
    }

    window.plusSlides = function(n) {
        slideIndex += n;

        if (slideIndex > slides.length) { slideIndex = 1; }
        if (slideIndex < 1) { slideIndex = slides.length; }

        // Display the selected slide
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slides[slideIndex - 1].style.display = "block";
    }
}

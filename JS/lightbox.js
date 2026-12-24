document.addEventListener("DOMContentLoaded", () => {
    const lightbox = document.getElementById("image-lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const closeButton = document.querySelector(".lightbox-close");

    // Stopping if the lightbox elements are not present on the page
    if (!lightbox || !lightboxImage || !closeButton) return;

    // Selecting the project images that should open in the lightbox
    const projectImages = document.querySelectorAll(`
        .sweatzone-image-single img,
        .sweatzone-wireframe-grid img,
        .sweatzone-design-images img,
        .sweatzone-highfi-grid img,
        .sweatzone-feature img,
        .sweatzone-before-after img
    `);

    // Opening the lightbox
    function openLightbox(image) {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt || "Enlarged project image";

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    // Closing the lightbox
    function closeLightbox() {
        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        lightboxImage.src = "";
        document.body.style.overflow = "";
    }

    // Adding click events to project images
    projectImages.forEach((image) => {
        image.addEventListener("click", () => {
            openLightbox(image);
        });
    });

    // Closing using the X button
    closeButton.addEventListener("click", closeLightbox);

    // Closing when clicking the dark background
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // Closing using the Escape key
    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            lightbox.classList.contains("active")
        ) {
            closeLightbox();
        }
    });
});
export const productImage = (image) => {
    if (!image) {
        return "/assets/suya-hero.jpg";
    }

    if (image.startsWith("/") || image.startsWith("http")) {
        return image;
    }

    return `/storage/${image}`;
};

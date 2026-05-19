const businessConfig = {
  googleRating: "5,0",
  googleReviewCount: "7",
  googleReviewsUrl: "https://www.google.com/search?newwindow=1&q=HamBuci+V%C3%A9lem%C3%A9nyek&rflfq=1&num=20&rldimm=17091863213423512662&tbm=lcl&hl=hu-HU#lkt=LocalPoiReviews",
  facebookUrl: "https://www.facebook.com/profile.php?id=61576244961185&locale=hu_HU"
};

const ratingValue = document.querySelector("[data-rating-value]");
const ratingText = document.querySelector("[data-rating-text]");
const googleReviewsLink = document.querySelector("[data-google-reviews-link]");
const facebookLink = document.querySelector("[data-facebook-link]");
const facebookEmbed = document.querySelector("[data-facebook-embed]");

if (businessConfig.googleRating && ratingValue) {
  ratingValue.textContent = `${businessConfig.googleRating}/5`;
}

if (businessConfig.googleReviewCount && ratingText) {
  ratingText.textContent = `${businessConfig.googleReviewCount} Google vélemény alapján`;
}

if (googleReviewsLink) {
  googleReviewsLink.href = businessConfig.googleReviewsUrl;
}

if (facebookLink) {
  facebookLink.href = businessConfig.facebookUrl;
}

if (facebookEmbed && /^https:\/\/www\.facebook\.com\/(?!search)/.test(businessConfig.facebookUrl)) {
  const pluginUrl = new URL("https://www.facebook.com/plugins/page.php");
  pluginUrl.searchParams.set("href", businessConfig.facebookUrl);
  pluginUrl.searchParams.set("tabs", "timeline");
  pluginUrl.searchParams.set("width", "420");
  pluginUrl.searchParams.set("height", "250");
  pluginUrl.searchParams.set("small_header", "false");
  pluginUrl.searchParams.set("adapt_container_width", "true");
  pluginUrl.searchParams.set("hide_cover", "false");
  pluginUrl.searchParams.set("show_facepile", "true");

  const iframe = document.createElement("iframe");
  iframe.title = "HamBuci Facebook oldal";
  iframe.loading = "lazy";
  iframe.allow = "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share";
  iframe.src = pluginUrl.toString();
  facebookEmbed.hidden = false;
  facebookEmbed.append(iframe);
}

const fs = require("fs");
const path = require("path");
const { SitemapStream, streamToPromise } = require("sitemap");
const axios = require("axios");

const API_URL = "https://backend-prod.sdcampus.com/api/v1/store";

async function generateSitemap() {
  try {
    const config = {
      headers: {
        "content-type": "application/json",
      },
    };

    const response = await axios.get(`${API_URL}/getSiteMap`, config);

    const { product, category, subCat, blog, homeCat } = response.data.data;
    const lastModifiedDate = "2024-01-31";
    const changeFrequency = "monthly";
    const priorityValue = 0.8; // Ensure this is a number

    const sitemap = new SitemapStream({
      hostname: "https://www.sdpublication.com",
    });

    // Add static URLs
    sitemap.write({ url: "/", lastmod: new Date().toISOString(), changefreq: "daily", priority: 1 });
    sitemap.write({ url: "/about-us", lastmod: new Date().toISOString(), changefreq: "weekly", priority: 1 });
    sitemap.write({ url: "/login", lastmod: new Date().toISOString(), changefreq: "weekly", priority: 1 });
    sitemap.write({ url: "/sale", lastmod: new Date().toISOString(), changefreq: "daily", priority: 1 });
    sitemap.write({ url: "/sale-products", lastmod: new Date().toISOString(), changefreq: "daily", priority: 1 });
    // Add dynamic URLs
    homeCat.forEach((slug) => {
      sitemap.write({
        url: `https://www.sdpublication.com${slug}`,
        lastmod: new Date().toISOString(),
        changefreq: 'daily',
        priority: priorityValue,
      });
    });

    category.forEach((slug) => {
      sitemap.write({
        url: `/category${slug}`,
        lastmod: new Date().toISOString(),
        changefreq: 'daily',
        priority: priorityValue,
      });
    });
    subCat.forEach((slug) => {
      sitemap.write({
        url: `/category${slug}`,
        lastmod: new Date().toISOString(),
        changefreq: "daily",
        priority: priorityValue,
      });
    });

    product.forEach((productItem) => {
      sitemap.write({
        url: `/product/${productItem.slug}`,
        lastmod: new Date().toISOString(),
        changefreq: "hourly",
        priority: 0.5,
      });
    });

    // blog.forEach((slug) => {
    //   sitemap.write({
    //     url: `/blog/${slug}`,
    //     changefreq: changeFrequency,
    //     priority: priorityValue,
    //   });
    // });

    sitemap.end();

    const sitemapXml = await streamToPromise(sitemap);

    fs.writeFileSync(
      path.resolve(__dirname, "../public/sitemap.xml"),
      sitemapXml
    );
  } catch (error) {
    console.error("Error generating sitemap:", error);
  }
}

generateSitemap();

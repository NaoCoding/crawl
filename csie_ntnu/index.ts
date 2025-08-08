/*
This typescript file is used to crawl the CSIE NTNU website for the latest news and events.
It uses Puppeteer for web scraping and Cheerio for parsing HTML.

Since I do not want to crawl all the data and affect the website.
Please modify the url and call csieNtnuCrawlTemplate() by yourself if needed.

IMPORTANT: 
Do not affect the website by crawling too much data.
Expecially this is our own university's website.
Please be respectful and considerate when using this code.
*/

const puppeteer = require('puppeteer');
const cheerio = require('cheerio');

function csieNtnuCrawlTemplate(url: string): Promise<{ title: string, link: string }[]> {
    return new Promise(async (resolve, reject) => {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        await page.goto(url);
        const html = await page.content();
        const $ = cheerio.load(html);
        const news: { title: string, link: string }[] = [];
        $('h2.blog-entry-title').children("a").each((_: any, element: any) => {
            const title = $(element).text();
            const link = $(element).attr('href');
            news.push({ title, link });
        });

        await browser.close();
        resolve(news);
    })
}
async function csieNtnuCrawlByDate(date: string) {
    const url = `https://www.csie.ntnu.edu.tw/index.php/${date}`;
    return await csieNtnuCrawlTemplate(url);
}

async function example(){
    // It is here to show how to use the crawl function.
    const date = "2025/08";
    console.log(await csieNtnuCrawlByDate(date));

}


// Replace / remove the following line if you want to use this file as a module.
example();
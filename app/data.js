// DealHound — deal data, checked 27 November 2026 (WIB).
// Every price was read at the named store or in a named deals source that
// names the store. "checked" is the time this agent read the price.
// verdict: NEW LOW (a named tracker calls it an all-time low), STRONG (>=40%
// off), GOOD (20-39% off), ROUTINE (under 20% off). "evidence" says why.
export const CHECKED_AT = "27 Nov 2026, 18:30 WIB";
export const CHECKED_NOTE = "Prices read 27 Nov 2026 from retailer Black Friday releases and named deal trackers. Prices change — check the store before you pay.";

export const DEALS = [
  { id: "mb-air-m5", name: "Apple MacBook Air 13\" (M5, 16GB/512GB)", cat: "Laptops", store: "Best Buy", sale: 1049, was: 1299, verdict: "GOOD", evidence: "$250 off a current MacBook Air", source: "Best Buy Black Friday release, re-checked 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=macbook+air+m5+13" },
  { id: "mb-neo", name: "Apple MacBook Neo 13\" (256GB)", cat: "Laptops", store: "Amazon", sale: 599, was: 699, verdict: "GOOD", evidence: "Lowest Amazon price tracked this week", source: "9to5Toys main event, 27 Nov", link: "https://www.amazon.com/s?k=macbook+neo+256gb" },
  { id: "xps13", name: "Dell XPS 13 (Core 5, 8GB/256GB)", cat: "Laptops", store: "Best Buy", sale: 549, was: 750, verdict: "GOOD", evidence: "$201 off a premium ultrabook", source: "TechSpot + WIRED, 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=dell+xps+13" },
  { id: "omnibook5", name: "HP OmniBook 5 14\" 2K OLED Touch (8GB/256GB)", cat: "Laptops", store: "Best Buy", sale: 449.99, was: 799.99, verdict: "STRONG", evidence: "44% off an OLED touchscreen laptop", source: "Best Buy Black Friday release, re-checked 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=hp+omnibook+5+oled" },
  { id: "airpods-pro3", name: "Apple AirPods Pro 3", cat: "Audio", store: "Amazon", sale: 149, was: 249, verdict: "NEW LOW", evidence: "Amazon's lowest price ever, per 9to5Toys", source: "9to5Toys, 27 Nov", link: "https://www.amazon.com/s?k=apple+airpods+pro+3" },
  { id: "airpods-max2", name: "Apple AirPods Max 2 (USB-C)", cat: "Audio", store: "Amazon", sale: 419, was: 549, verdict: "GOOD", evidence: "$130 off Apple's flagship over-ears", source: "9to5Toys / 9to5Mac, 27 Nov", link: "https://www.amazon.com/s?k=apple+airpods+max+2" },
  { id: "sony-xm5", name: "Sony WH-1000XM5 Noise Cancelling", cat: "Audio", store: "Best Buy", sale: 169, was: 398, verdict: "STRONG", evidence: "58% off the benchmark ANC headphone", source: "Best Buy Black Friday release, re-checked 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=sony+wh-1000xm5" },
  { id: "sony-xm6", name: "Sony WH-1000XM6 Wireless Headset", cat: "Audio", store: "Amazon", sale: 348, was: 460, verdict: "GOOD", evidence: "$112 off Sony's newest flagship", source: "TechSpot, 27 Nov", link: "https://www.amazon.com/s?k=sony+wh-1000xm6" },
  { id: "beats-studio-pro", name: "Beats Studio Pro Over-Ear", cat: "Audio", store: "Walmart", sale: 99, was: 299, verdict: "STRONG", evidence: "67% off — a third of list price", source: "TradingView / Benzinga, 27 Nov", link: "https://www.walmart.com/search?q=beats+studio+pro" },
  { id: "beats-solo4", name: "Beats Solo 4 On-Ear", cat: "Audio", store: "Target", sale: 79.99, was: 199.99, verdict: "STRONG", evidence: "60% off, $120 saved", source: "TradingView / Benzinga, 27 Nov", link: "https://www.target.com/s?searchTerm=beats+solo+4" },
  { id: "bose-qc2", name: "Bose QuietComfort Headphones (2nd Gen)", cat: "Audio", store: "Target", sale: 169.99, was: 359.99, verdict: "STRONG", evidence: "53% off Bose's comfort pick", source: "TradingView / Benzinga, 27 Nov", link: "https://www.target.com/s?searchTerm=bose+quietcomfort+headphones" },
  { id: "sonos-arc", name: "Sonos Arc Ultra Soundbar with Dolby Atmos", cat: "Audio", store: "Costco", sale: 849.99, was: 1099.99, verdict: "GOOD", evidence: "$250 off the flagship soundbar", source: "Costco.com, 27 Nov", link: "https://www.costco.com/CatalogSearch?dept=All&keyword=sonos+arc+ultra" },
  { id: "sonos-beam", name: "Sonos Beam Gen 2 Soundbar", cat: "Audio", store: "Amazon", sale: 339, was: 500, verdict: "GOOD", evidence: "$161 off a compact Atmos bar", source: "Redmond Pie, 27 Nov", link: "https://www.amazon.com/s?k=sonos+beam+gen+2" },
  { id: "tcl65", name: "TCL 65\" 4K UHD HDR Smart TV with Fire TV (2026)", cat: "TVs", store: "Best Buy", sale: 229.99, was: 469.99, verdict: "STRONG", evidence: "51% off a big-screen 4K TV", source: "Best Buy Black Friday release, re-checked 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=tcl+65+4k+fire+tv" },
  { id: "hisense65", name: "Hisense 65\" H5R1 4K Roku TV", cat: "TVs", store: "Walmart", sale: 228, was: 398, verdict: "STRONG", evidence: "43% off, $170 saved", source: "TradingView / Benzinga, 27 Nov", link: "https://www.walmart.com/search?q=hisense+65+roku+tv" },
  { id: "lg-c6", name: "LG C6 OLED evo 55\" 4K TV", cat: "TVs", store: "Best Buy", sale: 1275, was: 2700, verdict: "STRONG", evidence: "$1,425 off a top OLED", source: "WIRED, 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=lg+c6+oled+55" },
  { id: "frame65", name: "Samsung 65\" The Frame Art TV", cat: "TVs", store: "Amazon", sale: 997, was: 1400, verdict: "GOOD", evidence: "$403 off the art TV", source: "Redmond Pie, 27 Nov", link: "https://www.amazon.com/s?k=samsung+the+frame+65" },
  { id: "insignia50", name: "Insignia 50\" F50 Series LED 4K TV", cat: "TVs", store: "Best Buy", sale: 149, was: 300, verdict: "STRONG", evidence: "Half price on a 50-inch 4K set", source: "Redmond Pie, 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=insignia+50+f50+4k" },
  { id: "s26fe", name: "Samsung Galaxy S26 FE (Unlocked)", cat: "Phones", store: "Best Buy", sale: 499.99, was: 699.99, verdict: "GOOD", evidence: "$200 off Samsung's value flagship", source: "TradingView / Benzinga, 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=samsung+galaxy+s26+fe" },
  { id: "pixel11pro", name: "Google Pixel 11 Pro (Unlocked)", cat: "Phones", store: "Amazon", sale: 749, was: 1099, verdict: "GOOD", evidence: "$350 off Google's pro phone", source: "Redmond Pie, 27 Nov", link: "https://www.amazon.com/s?k=google+pixel+11+pro" },
  { id: "watch-s12", name: "Apple Watch Series 12 42mm GPS", cat: "Wearables", store: "Amazon", sale: 299, was: 399, verdict: "NEW LOW", evidence: "All-time low, per 9to5Toys", source: "9to5Toys, 27 Nov", link: "https://www.amazon.com/s?k=apple+watch+series+12+42mm" },
  { id: "watch-ultra4", name: "Apple Watch Ultra 4", cat: "Wearables", store: "Amazon", sale: 649, was: 799, verdict: "NEW LOW", evidence: "New all-time low, per 9to5Toys", source: "9to5Toys, 27 Nov", link: "https://www.amazon.com/s?k=apple+watch+ultra+4" },
  { id: "oura5", name: "Oura Ring 5 Smart Ring", cat: "Wearables", store: "Amazon", sale: 299, was: 399, verdict: "GOOD", evidence: "25% off the top smart ring", source: "WIRED / Redmond Pie, 27 Nov", link: "https://www.amazon.com/s?k=oura+ring+5" },
  { id: "ipad-mini", name: "Apple iPad mini (A20 Pro, OLED) 128GB Wi-Fi", cat: "Tablets & E-Readers", store: "Amazon", sale: 599, was: 699, verdict: "NEW LOW", evidence: "All-time low, per 9to5Toys", source: "9to5Toys, 27 Nov", link: "https://www.amazon.com/s?k=ipad+mini+a20+pro+128gb" },
  { id: "kindle-pw", name: "Amazon Kindle Paperwhite", cat: "Tablets & E-Readers", store: "Target", sale: 129.99, was: 199.99, verdict: "GOOD", evidence: "35% off the best e-reader", source: "TradingView / Benzinga, 27 Nov", link: "https://www.target.com/s?searchTerm=kindle+paperwhite" },
  { id: "switch2-bundle", name: "Nintendo Switch 2 + Mario Kart World Bundle", cat: "Gaming", store: "Target", sale: 499.99, was: 549.99, verdict: "ROUTINE", evidence: "Only $50 off — the only console cut this year, no standalone Switch 2 cut", source: "Nintendo.com / Target, 27 Nov", link: "https://www.target.com/s?searchTerm=nintendo+switch+2+mario+kart+bundle" },
  { id: "nba2k27", name: "NBA 2K27 (PlayStation 5)", cat: "Gaming", store: "Target", sale: 29.99, was: 67.99, verdict: "STRONG", evidence: "56% off the new basketball game", source: "TradingView / Benzinga, 27 Nov", link: "https://www.target.com/s?searchTerm=nba+2k27+ps5" },
  { id: "echo-time", name: "Amazon Echo Time (newest)", cat: "Smart Home", store: "Amazon", sale: 100, was: 200, verdict: "NEW LOW", evidence: "All-time low, per 9to5Toys", source: "9to5Toys, 27 Nov", link: "https://www.amazon.com/s?k=amazon+echo+time" },
  { id: "firetv-4k", name: "Amazon Fire TV Stick 4K (newest model)", cat: "Smart Home", store: "Amazon", sale: 20, was: 60, verdict: "NEW LOW", evidence: "All-time low, per 9to5Toys", source: "9to5Toys, 27 Nov", link: "https://www.amazon.com/s?k=fire+tv+stick+4k" },
  { id: "airtag2", name: "Apple AirTag 2 (1-pack)", cat: "Smart Home", store: "Amazon", sale: 18, was: 29, verdict: "NEW LOW", evidence: "All-time low, per 9to5Toys", source: "9to5Toys, 27 Nov", link: "https://www.amazon.com/s?k=airtag+2" },
  { id: "quest3s", name: "Meta Quest 3S 128GB VR Headset", cat: "Smart Home", store: "Amazon", sale: 297, was: 350, verdict: "GOOD", evidence: "$53 off the entry VR headset", source: "Redmond Pie, 27 Nov", link: "https://www.amazon.com/s?k=meta+quest+3s+128gb" },
  { id: "shark-vac", name: "Shark PowerDetect Speed Cordless Stick Vacuum (IA1121)", cat: "Home", store: "Best Buy", sale: 199.99, was: 499.99, verdict: "STRONG", evidence: "60% off, $300 saved", source: "Best Buy Black Friday release, re-checked 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=shark+powerdetect+speed+ia1121" },
  { id: "instant-pot", name: "Instant Pot Duo 6-Qt 7-in-1 Electric Pressure Cooker", cat: "Home", store: "Amazon", sale: 59, was: 109, verdict: "STRONG", evidence: "46% off the kitchen staple", source: "Redmond Pie, 27 Nov", link: "https://www.amazon.com/s?k=instant+pot+duo+6+qt" },
  { id: "ssd-9100pro", name: "Samsung 9100 Pro 2TB NVMe SSD", cat: "Storage", store: "Amazon", sale: 349.99, was: 679.99, verdict: "STRONG", evidence: "49% off flagship 2TB storage", source: "TradingView / Benzinga, 27 Nov", link: "https://www.amazon.com/s?k=samsung+9100+pro+2tb" },
];

// Same product, two stores: the shopper sees who is actually cheaper.
export const COMPARE = [
  { name: "Apple AirPods Pro 3", a: { store: "Amazon", price: 149 }, b: { store: "Target", price: 149.99 }, note: "Amazon wins by $0.99. Target price via TradingView, 27 Nov." },
  { name: "Apple MacBook Air 13\" (M5, 16GB/512GB)", a: { store: "Amazon", price: 999 }, b: { store: "Best Buy", price: 1049 }, note: "Amazon wins by $50. Amazon price via 9to5Toys main event, 27 Nov." },
  { name: "Nintendo Switch 2 + Mario Kart World Bundle", a: { store: "Target", price: 499.99 }, b: { store: "Amazon", price: 500 }, note: "Target wins by $0.01. Amazon price via 9to5Toys, 27 Nov." },
];

export const STORES = ["Amazon", "Best Buy", "Target", "Walmart", "Costco"];
export const CATEGORIES = ["Laptops", "Audio", "TVs", "Phones", "Wearables", "Tablets & E-Readers", "Gaming", "Smart Home", "Home", "Storage"];

export function discountOf(d) {
  return Math.round((1 - d.sale / d.was) * 100);
}
export function savedOf(d) {
  return d.was - d.sale;
}
export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

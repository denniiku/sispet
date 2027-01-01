/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 18/20 — Complete Media, Video & Image Gallery + Coat Aesthetics Hub
   Target Pages:
     - media-gallery.html & id__media-gallery.html
     - dazzle-beauty.html & id__dazzle-beauty.html
     - auto-draft.html    & id__auto-draft.html
   ========================================================================== */
(function () {
  "use strict";

  var STAMPED_VISUALS = [

  ];

  var ORIGINAL_VISUALS = [
    { cat: "original", src: "./storage/img_0001.png", title: "DAZZLE ARCHIVE • IMG_0001.PNG (880×206)" },
    { cat: "original", src: "./storage/img_0002.jpg", title: "DAZZLE ARCHIVE • IMG_0002.JPG (1400×592)" },
    { cat: "original", src: "./storage/img_0003.webp", title: "DAZZLE ARCHIVE • IMG_0003.WEBP (0×0)" },
    { cat: "original", src: "./storage/img_0004.jpg", title: "DAZZLE ARCHIVE • IMG_0004.JPG (2560×1082)" },
    { cat: "original", src: "./storage/img_0006.jpg", title: "DAZZLE ARCHIVE • IMG_0006.JPG (1536×640)" },
    { cat: "original", src: "./storage/img_0007.jpg", title: "DAZZLE ARCHIVE • IMG_0007.JPG (1536×640)" },
    { cat: "original", src: "./storage/img_0008.jpg", title: "DAZZLE ARCHIVE • IMG_0008.JPG (1536×640)" },
    { cat: "original", src: "./storage/img_0009.jpg", title: "DAZZLE ARCHIVE • IMG_0009.JPG (1536×640)" },
    { cat: "original", src: "./storage/img_0010.jpg", title: "DAZZLE ARCHIVE • IMG_0010.JPG (1536×640)" },
    { cat: "original", src: "./storage/img_0017.png", title: "DAZZLE ARCHIVE • IMG_0017.PNG (240×240)" },
    { cat: "original", src: "./storage/img_0018.png", title: "DAZZLE ARCHIVE • IMG_0018.PNG (240×240)" },
    { cat: "original", src: "./storage/img_0021.png", title: "DAZZLE ARCHIVE • IMG_0021.PNG (192×192)" },
    { cat: "original", src: "./storage/img_0022.png", title: "DAZZLE ARCHIVE • IMG_0022.PNG (180×180)" },
    { cat: "original", src: "./storage/img_0024.png", title: "DAZZLE ARCHIVE • IMG_0024.PNG (400×400)" },
    { cat: "original", src: "./storage/img_0025.jpg", title: "DAZZLE ARCHIVE • IMG_0025.JPG (2560×1066)" },
    { cat: "original", src: "./storage/img_0026.jpg", title: "DAZZLE ARCHIVE • IMG_0026.JPG (1400×583)" },
    { cat: "original", src: "./storage/img_0027.jpg", title: "DAZZLE ARCHIVE • IMG_0027.JPG (2560×1030)" },
    { cat: "original", src: "./storage/img_0028.jpg", title: "DAZZLE ARCHIVE • IMG_0028.JPG (2560×1707)" },
    { cat: "original", src: "./storage/img_0029.jpg", title: "DAZZLE ARCHIVE • IMG_0029.JPG (2560×1050)" },
    { cat: "original", src: "./storage/img_0030.jpg", title: "DAZZLE ARCHIVE • IMG_0030.JPG (2560×1439)" },
    { cat: "original", src: "./storage/img_0031.jpg", title: "DAZZLE ARCHIVE • IMG_0031.JPG (2560×1436)" },
    { cat: "original", src: "./storage/img_0032.jpg", title: "DAZZLE ARCHIVE • IMG_0032.JPG (1447×2048)" },
    { cat: "original", src: "./storage/img_0033.jpg", title: "DAZZLE ARCHIVE • IMG_0033.JPG (1200×800)" },
    { cat: "original", src: "./storage/img_0034.jpg", title: "DAZZLE ARCHIVE • IMG_0034.JPG (1400×582)" },
    { cat: "original", src: "./storage/img_0035.jpg", title: "DAZZLE ARCHIVE • IMG_0035.JPG (614×800)" },
    { cat: "original", src: "./storage/img_0036.jpg", title: "DAZZLE ARCHIVE • IMG_0036.JPG (600×400)" },
    { cat: "original", src: "./storage/img_0037.jpg", title: "DAZZLE ARCHIVE • IMG_0037.JPG (600×400)" },
    { cat: "original", src: "./storage/img_0038.webp", title: "DAZZLE ARCHIVE • IMG_0038.WEBP (0×0)" },
    { cat: "original", src: "./storage/img_0039.jpg", title: "DAZZLE ARCHIVE • IMG_0039.JPG (600×399)" },
    { cat: "original", src: "./storage/img_0040.jpg", title: "DAZZLE ARCHIVE • IMG_0040.JPG (737×800)" },
    { cat: "original", src: "./storage/img_0042.jpg", title: "DAZZLE ARCHIVE • IMG_0042.JPG (1400×594)" },
    { cat: "original", src: "./storage/img_0043.jpg", title: "DAZZLE ARCHIVE • IMG_0043.JPG (1000×700)" },
    { cat: "original", src: "./storage/img_0044.webp", title: "DAZZLE ARCHIVE • IMG_0044.WEBP (0×0)" },
    { cat: "original", src: "./storage/img_0045.png", title: "DAZZLE ARCHIVE • IMG_0045.PNG (600×600)" },
    { cat: "original", src: "./storage/img_0046.png", title: "DAZZLE ARCHIVE • IMG_0046.PNG (600×600)" },
    { cat: "original", src: "./storage/img_0047.png", title: "DAZZLE ARCHIVE • IMG_0047.PNG (600×600)" },
    { cat: "original", src: "./storage/img_0048.png", title: "DAZZLE ARCHIVE • IMG_0048.PNG (600×600)" },
    { cat: "original", src: "./storage/img_0049.png", title: "DAZZLE ARCHIVE • IMG_0049.PNG (600×335)" },
    { cat: "original", src: "./storage/img_0050.jpg", title: "DAZZLE ARCHIVE • IMG_0050.JPG (1400×574)" },
    { cat: "original", src: "./storage/img_0051.png", title: "DAZZLE ARCHIVE • IMG_0051.PNG (800×800)" },
    { cat: "original", src: "./storage/img_0052.jpg", title: "DAZZLE ARCHIVE • IMG_0052.JPG (300×400)" },
    { cat: "original", src: "./storage/img_0053.png", title: "DAZZLE ARCHIVE • IMG_0053.PNG (300×400)" },
    { cat: "original", src: "./storage/img_0054.png", title: "DAZZLE ARCHIVE • IMG_0054.PNG (300×400)" },
    { cat: "original", src: "./storage/img_0055.png", title: "DAZZLE ARCHIVE • IMG_0055.PNG (300×400)" },
    { cat: "original", src: "./storage/img_0056.png", title: "DAZZLE ARCHIVE • IMG_0056.PNG (300×400)" },
    { cat: "original", src: "./storage/img_0057.webp", title: "DAZZLE ARCHIVE • IMG_0057.WEBP (0×0)" },
    { cat: "original", src: "./storage/img_0058.png", title: "DAZZLE ARCHIVE • IMG_0058.PNG (600×600)" },
    { cat: "original", src: "./storage/img_0059.jpg", title: "DAZZLE ARCHIVE • IMG_0059.JPG (1920×527)" },
    { cat: "original", src: "./storage/img_0062.jpg", title: "DAZZLE ARCHIVE • IMG_0062.JPG (800×800)" },
    { cat: "original", src: "./storage/img_0063.jpg", title: "DAZZLE ARCHIVE • IMG_0063.JPG (800×800)" },
    { cat: "original", src: "./storage/img_0064.jpg", title: "DAZZLE ARCHIVE • IMG_0064.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0065.png", title: "DAZZLE ARCHIVE • IMG_0065.PNG (300×400)" },
    { cat: "original", src: "./storage/img_0066.png", title: "DAZZLE ARCHIVE • IMG_0066.PNG (300×400)" },
    { cat: "original", src: "./storage/img_0067.png", title: "DAZZLE ARCHIVE • IMG_0067.PNG (300×300)" },
    { cat: "original", src: "./storage/img_0068.png", title: "DAZZLE ARCHIVE • IMG_0068.PNG (300×300)" },
    { cat: "original", src: "./storage/img_0069.png", title: "DAZZLE ARCHIVE • IMG_0069.PNG (300×300)" },
    { cat: "original", src: "./storage/img_0070.png", title: "DAZZLE ARCHIVE • IMG_0070.PNG (600×800)" },
    { cat: "original", src: "./storage/img_0072.png", title: "DAZZLE ARCHIVE • IMG_0072.PNG (600×800)" },
    { cat: "original", src: "./storage/img_0073.png", title: "DAZZLE ARCHIVE • IMG_0073.PNG (600×600)" },
    { cat: "original", src: "./storage/img_0074.jpg", title: "DAZZLE ARCHIVE • IMG_0074.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0075.jpg", title: "DAZZLE ARCHIVE • IMG_0075.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0076.jpg", title: "DAZZLE ARCHIVE • IMG_0076.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0077.jpg", title: "DAZZLE ARCHIVE • IMG_0077.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0083.jpg", title: "DAZZLE ARCHIVE • IMG_0083.JPG (860×1457)" },
    { cat: "original", src: "./storage/img_0084.jpg", title: "DAZZLE ARCHIVE • IMG_0084.JPG (860×1428)" },
    { cat: "original", src: "./storage/img_0085.jpg", title: "DAZZLE ARCHIVE • IMG_0085.JPG (860×1583)" },
    { cat: "original", src: "./storage/img_0086.jpg", title: "DAZZLE ARCHIVE • IMG_0086.JPG (860×1374)" },
    { cat: "original", src: "./storage/img_0087.jpg", title: "DAZZLE ARCHIVE • IMG_0087.JPG (860×1424)" },
    { cat: "original", src: "./storage/img_0088.jpg", title: "DAZZLE ARCHIVE • IMG_0088.JPG (860×1722)" },
    { cat: "original", src: "./storage/img_0089.jpg", title: "DAZZLE ARCHIVE • IMG_0089.JPG (860×1454)" },
    { cat: "original", src: "./storage/img_0090.jpg", title: "DAZZLE ARCHIVE • IMG_0090.JPG (860×1727)" },
    { cat: "original", src: "./storage/img_0091.jpg", title: "DAZZLE ARCHIVE • IMG_0091.JPG (860×1760)" },
    { cat: "original", src: "./storage/img_0092.jpg", title: "DAZZLE ARCHIVE • IMG_0092.JPG (860×1043)" },
    { cat: "original", src: "./storage/img_0093.jpg", title: "DAZZLE ARCHIVE • IMG_0093.JPG (860×1519)" },
    { cat: "original", src: "./storage/img_0094.jpg", title: "DAZZLE ARCHIVE • IMG_0094.JPG (860×1672)" },
    { cat: "original", src: "./storage/img_0095.jpg", title: "DAZZLE ARCHIVE • IMG_0095.JPG (860×2368)" },
    { cat: "original", src: "./storage/img_0096.jpg", title: "DAZZLE ARCHIVE • IMG_0096.JPG (860×2153)" },
    { cat: "original", src: "./storage/img_0097.jpg", title: "DAZZLE ARCHIVE • IMG_0097.JPG (860×2387)" },
    { cat: "original", src: "./storage/img_0098.jpg", title: "DAZZLE ARCHIVE • IMG_0098.JPG (860×1932)" },
    { cat: "original", src: "./storage/img_0099.jpg", title: "DAZZLE ARCHIVE • IMG_0099.JPG (860×1583)" },
    { cat: "original", src: "./storage/img_0100.png", title: "DAZZLE ARCHIVE • IMG_0100.PNG (600×600)" },
    { cat: "original", src: "./storage/img_0101.jpg", title: "DAZZLE ARCHIVE • IMG_0101.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0102.jpg", title: "DAZZLE ARCHIVE • IMG_0102.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0103.jpg", title: "DAZZLE ARCHIVE • IMG_0103.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0108.jpg", title: "DAZZLE ARCHIVE • IMG_0108.JPG (860×1457)" },
    { cat: "original", src: "./storage/img_0109.jpg", title: "DAZZLE ARCHIVE • IMG_0109.JPG (860×1428)" },
    { cat: "original", src: "./storage/img_0110.jpg", title: "DAZZLE ARCHIVE • IMG_0110.JPG (860×1583)" },
    { cat: "original", src: "./storage/img_0111.jpg", title: "DAZZLE ARCHIVE • IMG_0111.JPG (860×1374)" },
    { cat: "original", src: "./storage/img_0112.jpg", title: "DAZZLE ARCHIVE • IMG_0112.JPG (860×1423)" },
    { cat: "original", src: "./storage/img_0113.jpg", title: "DAZZLE ARCHIVE • IMG_0113.JPG (860×1722)" },
    { cat: "original", src: "./storage/img_0114.jpg", title: "DAZZLE ARCHIVE • IMG_0114.JPG (860×1800)" },
    { cat: "original", src: "./storage/img_0115.jpg", title: "DAZZLE ARCHIVE • IMG_0115.JPG (860×1671)" },
    { cat: "original", src: "./storage/img_0116.jpg", title: "DAZZLE ARCHIVE • IMG_0116.JPG (860×1555)" },
    { cat: "original", src: "./storage/img_0117.png", title: "DAZZLE ARCHIVE • IMG_0117.PNG (860×2477)" },
    { cat: "original", src: "./storage/img_0118.png", title: "DAZZLE ARCHIVE • IMG_0118.PNG (860×1671)" },
    { cat: "original", src: "./storage/img_0119.jpg", title: "DAZZLE ARCHIVE • IMG_0119.JPG (860×2368)" },
    { cat: "original", src: "./storage/img_0120.png", title: "DAZZLE ARCHIVE • IMG_0120.PNG (860×2151)" },
    { cat: "original", src: "./storage/img_0121.png", title: "DAZZLE ARCHIVE • IMG_0121.PNG (860×2053)" },
    { cat: "original", src: "./storage/img_0122.jpg", title: "DAZZLE ARCHIVE • IMG_0122.JPG (860×2268)" },
    { cat: "original", src: "./storage/img_0123.png", title: "DAZZLE ARCHIVE • IMG_0123.PNG (860×1572)" },
    { cat: "original", src: "./storage/img_0124.png", title: "DAZZLE ARCHIVE • IMG_0124.PNG (860×1202)" },
    { cat: "original", src: "./storage/img_0125.png", title: "DAZZLE ARCHIVE • IMG_0125.PNG (600×600)" },
    { cat: "original", src: "./storage/img_0126.jpg", title: "DAZZLE ARCHIVE • IMG_0126.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0127.jpg", title: "DAZZLE ARCHIVE • IMG_0127.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0128.jpg", title: "DAZZLE ARCHIVE • IMG_0128.JPG (600×600)" },
    { cat: "original", src: "./storage/img_0133.png", title: "DAZZLE ARCHIVE • IMG_0133.PNG (860×1457)" },
    { cat: "original", src: "./storage/img_0134.png", title: "DAZZLE ARCHIVE • IMG_0134.PNG (860×1428)" },
    { cat: "original", src: "./storage/img_0135.png", title: "DAZZLE ARCHIVE • IMG_0135.PNG (860×1583)" },
    { cat: "original", src: "./storage/img_0136.png", title: "DAZZLE ARCHIVE • IMG_0136.PNG (860×1374)" },
    { cat: "original", src: "./storage/img_0137.jpg", title: "DAZZLE ARCHIVE • IMG_0137.JPG (860×1432)" },
    { cat: "original", src: "./storage/img_0138.png", title: "DAZZLE ARCHIVE • IMG_0138.PNG (860×1714)" },
    { cat: "original", src: "./storage/img_0139.png", title: "DAZZLE ARCHIVE • IMG_0139.PNG (860×1800)" },
    { cat: "original", src: "./storage/img_0140.png", title: "DAZZLE ARCHIVE • IMG_0140.PNG (860×1652)" },
    { cat: "original", src: "./storage/img_0141.jpg", title: "DAZZLE ARCHIVE • IMG_0141.JPG (860×1574)" },
    { cat: "original", src: "./storage/img_0142.png", title: "DAZZLE ARCHIVE • IMG_0142.PNG (860×2525)" },
    { cat: "original", src: "./storage/img_0143.png", title: "DAZZLE ARCHIVE • IMG_0143.PNG (860×1623)" },
    { cat: "original", src: "./storage/img_0144.jpg", title: "DAZZLE ARCHIVE • IMG_0144.JPG (860×2367)" },
    { cat: "original", src: "./storage/img_0145.png", title: "DAZZLE ARCHIVE • IMG_0145.PNG (847×2560)" },
    { cat: "original", src: "./storage/img_0146.jpg", title: "DAZZLE ARCHIVE • IMG_0146.JPG (860×1934)" },
    { cat: "original", src: "./storage/img_0147.png", title: "DAZZLE ARCHIVE • IMG_0147.PNG (860×1937)" },
    { cat: "original", src: "./storage/img_0148.png", title: "DAZZLE ARCHIVE • IMG_0148.PNG (860×1578)" },
    { cat: "original", src: "./storage/img_0149.jpg", title: "DAZZLE ARCHIVE • IMG_0149.JPG (860×1196)" }
  ];

  var KR_DETAIL_VISUALS = [
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_01.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_01.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_02.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_02.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_03.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_03.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_04.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_04.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_05.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_05.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_06.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_06.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_07.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_07.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_08.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_08.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_09.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_09.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_10.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_10.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_11.png", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_11.png" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_12.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_12.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_13.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_13.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_14.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_14.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_15.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_15.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_16.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_16.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_17.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_17.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_18.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_18.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_19.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_19.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_20.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_20.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_21.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_21.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_22.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_22.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_23.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_23.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_24.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_24.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_25.png", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_25.png" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_26.png", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_26.png" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_27.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_27.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_28.png", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_28.png" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_29.png", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_29.png" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_30.jpg", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_30.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_31.png", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_31.png" },
    { cat: "krdetail", src: "./storage/kr-detail/allstage-dog/kr_32.png", title: "KR INFOGRAPHIC • ALLSTAGE-DOG / kr_32.png" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_01.png", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_01.png" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_02.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_02.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_03.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_03.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_04.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_04.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_05.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_05.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_06.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_06.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_07.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_07.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_08.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_08.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_09.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_09.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_10.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_10.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_11.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_11.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_12.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_12.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_13.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_13.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_14.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_14.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_15.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_15.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_16.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_16.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_17.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_17.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_18.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_18.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_19.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_19.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_20.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_20.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_21.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_21.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/cat-allstage/kr_22.jpg", title: "KR INFOGRAPHIC • CAT-ALLSTAGE / kr_22.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_01.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_01.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_02.jpg", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_02.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_03.jpg", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_03.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_04.jpg", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_04.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_05.jpg", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_05.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_06.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_06.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_07.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_07.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_08.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_08.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_09.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_09.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_10.jpg", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_10.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_11.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_11.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_12.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_12.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_13.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_13.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_14.jpg", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_14.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_15.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_15.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_16.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_16.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_17.jpg", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_17.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_18.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_18.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_19.jpg", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_19.jpg" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_20.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_20.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_21.png", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_21.png" },
    { cat: "krdetail", src: "./storage/kr-detail/smallbreed-dog/kr_22.jpg", title: "KR INFOGRAPHIC • SMALLBREED-DOG / kr_22.jpg" }
  ];

  var ALL_ITEMS = STAMPED_VISUALS.concat(ORIGINAL_VISUALS).concat(KR_DETAIL_VISUALS);
  var activeTab = "all";

  function detectRouteType() {
    var seg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "").toLowerCase();
    if (seg.indexOf("dazzle-beauty") !== -1) return "beauty";
    return "media";
  }

  function renderGalleryItems() {
    var grid = document.getElementById("dzr-med-grid-mount");
    var lbl  = document.getElementById("dzr-med-count-lbl");
    if (!grid || !window.DZR) return;
    var tx = DZR.tx;

    var list = ALL_ITEMS.filter(function (it) {
      if (activeTab === "all") return true;
      if (activeTab === "s01_05") return it.cat === "science" && it.stage <= 5;
      if (activeTab === "s06_10") return it.cat === "science" && it.stage >= 6;
      return it.cat === activeTab;
    });

    grid.innerHTML = list.map(function (it, idx) {
      var containCls = (it.cat === "original" || it.cat === "krdetail") ? " is-contain" : "";
      var badgeTxt   = (it.cat === "science") ? ("S" + (it.stage < 10 ? "0" + it.stage : it.stage)) : (it.cat === "krdetail" ? "KR-SPEC" : "ARCHIVE");
      return (
        '<article class="dzr-med-item">' +
          '<div class="dzr-med-frame' + containCls + '">' +
            '<img src="' + it.src + '" data-dzr-zoom="' + it.src + '" alt="' + it.title + ' — DAZZLE × sisPet Visual #' + (idx + 1) + '" loading="lazy">' +
          '</div>' +
          '<div class="dzr-med-meta">' +
            '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + it.title + '</span>' +
            '<span style="color:var(--dzr-pet-sky-dk);">' + badgeTxt + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    if (lbl) {
      lbl.textContent = tx("Menampilkan " + list.length + " Aset Visual Terverifikasi", "Displaying " + list.length + " Verified Visual Assets");
    }

    document.querySelectorAll("[data-dzr-mtab]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-dzr-mtab") === activeTab);
    });
    DZR.bindZoom(grid);
  }

  function renderMediaOrBeautyPage() {
    var root = document.getElementById("dzr-media-mount");
    if (!root || !window.DZR) return;
    var tx   = DZR.tx;
    var cfg  = DZR.config;
    var rTyp = detectRouteType();

    var beautyIntroHtml = (rTyp === "beauty") ? (
      '<section class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("ESTETIKA BULU, KULIT &amp; AREA MATA HEWAN • DAZZLE × IRUKA PET AESTHETIC", "COAT, DERMAL &amp; PERIOCULAR AESTHETICS • DAZZLE × IRUKA PET AESTHETIC") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx("Kecantikan Bulu Anjing &amp; Kucing Dimulai dari Nutrisi Lipid Omega-3, Peptida Bersih &amp; Spa pH Netral", "Lustrous Coat &amp; Clean White Fur Begin Inside the Bowl — Supported by pH-Balanced Salon Care") +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Halaman ini menyatukan solusi kecantikan bulu dan kesehatan kulit DAZZLE bersama ekosistem IruKa Pet Aesthetic &amp; Ayurvedic Therapy: (1) Asam lemak laut EPA/DHA dari salmon Atlantik &amp; 99,15% lipid hewani untuk kilau bulu, (2) DAZZLE Soft Gen-2 Tear Stains (peptida rendah IgE + Dandelion + Asam Hialuronat) untuk merawat bulu wajah putih dari noda porfirin, serta (3) perawatan luar med-shampoo ber-pH 6,5–7,5.",
                  "This hub unites DAZZLE's internal coat-beauty nutrition with IruKa Pet Aesthetic &amp; Ayurvedic salon care: (1) marine EPA/DHA and 99.15% animal lipids nourishing epidermal ceramide shine, (2) DAZZLE Soft Gen-2 Tear Stains (low-kDa peptides + Dandelion + Hyaluronic Acid) supporting clean white facial fur, and (3) species-buffered pH 6.5–7.5 salon spa protocols."
                ) +
              '</p>' +
              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="./product__soft-dog-food-dazzle-tear-stain.html">' + tx("Lihat Formula Soft Tear Stains (Bulu Putih) →", "Explore Soft Tear Stains (White Coat) →") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="./product__dry-food-cat-dazzle-all-life-stages.html">' + tx("Lihat Formula Kucing Salmon Omega-3 →", "Explore Feline Salmon Omega-3 →") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s04/s4-06-therapeutic-salon-k9-trust.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-06-therapeutic-salon-k9-trust.jpg" alt="Pet Coat Aesthetics and Therapeutic Grooming Spa">' +
              '<div class="dzr-visual-caption"><strong>INTERNAL OMEGA-3 + EXTERNAL PET AESTHETIC SPA</strong><span>DAZZLE × IruKa Pet Aesthetic</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    ) : '';

    root.innerHTML =
      /* HERO: COMPLETE VISUAL, VIDEO & ARCHIVE VAULT */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' +
            (rTyp === "beauty"
              ? tx("NUTRISI ESTETIKA BULU &amp; PUSAT MEDIA VISUAL LENGKAP", "PET COAT AESTHETICS &amp; COMPLETE VISUAL MEDIA ARCHIVE")
              : tx("PUSAT TRANSPARANSI MEDIA, VIDEO RESMI &amp; ARSIP VISUAL LENGKAP", "COMPLETE OFFICIAL VIDEO, SCIENCE VISUAL &amp; ARCHIVE GALLERY")) +
          '</span>' +
          '<h1 class="dzr-h1">' +
            (rTyp === "beauty"
              ? tx("Nutrisi Estetika Bulu &amp; Galeri Lengkap Visual DAZZLE Indonesia", "Pet Coat Beauty Nutrition &amp; Complete DAZZLE Visual Archive")
              : tx("Seluruh Video Resmi, 100 Ilustrasi Sains sisPet &amp; Arsip Foto Asli DAZZLE dalam Satu Perpustakaan Terbuka", "Every Official Video, All 100 sisPet Science Visuals &amp; Preserved Archive Photos in One Open Library")) +
          '</h1>' +
          '<p class="dzr-lead">' +
            tx(
              "Transparansi membangun kepercayaan. Di halaman ini Anda dapat menonton seluruh video resmi DAZZLE, mengunjungi kanal media sosial regional, serta memeriksa ratusan gambar sains nutrisi, kemasan asli, dan infografis teknis Korea dengan fitur perbesaran resolusi penuh.",
              "Transparency builds lasting confidence. Watch every official DAZZLE video clip, connect with regional social channels, and inspect our complete collection of nutritional science visuals, original product photography, and Korean technical infographics at full zoom."
            ) +
          '</p>' +

          '<div class="dzr-social-strip">' +
            '<a class="dzr-social-pill" href="https://www.youtube.com/watch?v=wC9QEFcQPN8" target="_blank" rel="noopener">▶ YouTube @Dazzlepetfood ↗</a>' +
            '<a class="dzr-social-pill" href="https://www.youtube.com/shorts/D8mCKuIfeig" target="_blank" rel="noopener">📱 Official YouTube Shorts ↗</a>' +
            '<a class="dzr-social-pill" href="https://www.instagram.com/dazzle.vietnam" target="_blank" rel="noopener">📸 Instagram Regional ↗</a>' +
            '<a class="dzr-social-pill" href="https://www.facebook.com/profile.php?id=61582610297425" target="_blank" rel="noopener">📘 Facebook Official ↗</a>' +
            '<a class="dzr-social-pill" href="' + cfg.domains.sisTvId + '" target="_blank" rel="noopener">📺 mall.sisTV.id Broadcast ↗</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      beautyIntroHtml +

      /* SECTION 01: COMPLETE 3-VIDEO CINEMA */
      '<section class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("SINEMA VIDEO LENGKAP (3 VIDEO)", "COMPLETE VIDEO SHOWCASE (3 FILMS)") + '</span>' +
          '<h2 class="dzr-h2">' + tx("Film Resmi Brand, Klip Tekstur Kibble Shorts &amp; Referensi Komparasi Korea", "Official Brand Film, Texture Shorts &amp; Korean Dry-Food Benchmark Video") + '</h2>' +
          '<div class="dzr-grid-3" style="margin-top:26px;">' +
            '<div class="dzr-video-card"><div class="dzr-video-ratio"><iframe src="' + cfg.videos.brandMainEmbed + '" title="DAZZLE Official Brand Video" loading="lazy" allowfullscreen></iframe></div><div class="dzr-visual-caption"><strong>01 • OFFICIAL BRAND FILM</strong><span>wC9QEFcQPN8</span></div></div>' +
            '<div class="dzr-video-card"><div class="dzr-video-ratio"><iframe src="' + cfg.videos.brandShortsEmbed + '" title="DAZZLE Official Shorts" loading="lazy" allowfullscreen></iframe></div><div class="dzr-visual-caption"><strong>02 • OFFICIAL SHORTS CLIP</strong><span>D8mCKuIfeig</span></div></div>' +
            '<div class="dzr-video-card"><div class="dzr-video-ratio"><iframe src="' + cfg.videos.krTop10CompareEmbed + '" title="Korean Top 10 Dry Dog Food Comparison" loading="lazy" allowfullscreen></iframe></div><div class="dzr-visual-caption"><strong>03 • KOREAN TOP-10 BENCHMARK</strong><span>PETSk3cTBBE</span></div></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: INTERACTIVE MASTER VISUAL ARCHIVE (100 STAMPED + ALL ORIGINAL + KR DETAIL) */
      '<section class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("PERPUSTAKAAN VISUAL LENGKAP • KLIK GAMBAR UNTUK ZOOM", "COMPLETE MASTER IMAGE VAULT • CLICK ANY IMAGE TO ZOOM") + '</span>' +
          '<h2 class="dzr-h2">' + tx("Jelajahi Seluruh Visual Sains sisPet, Kemasan Asli &amp; Infografis Korea", "Browse Every sisPet Science Visual, Preserved Package Photo &amp; Korean Infographic") + '</h2>' +

          '<div class="dzr-med-toolbar">' +
            '<div class="dzr-med-tabs" role="tablist">' +
              '<button type="button" class="dzr-med-tab is-active" data-dzr-mtab="all">' + tx("Semua Visual (" + ALL_ITEMS.length + ")", "All Visuals (" + ALL_ITEMS.length + ")") + '</button>' +
              '<button type="button" class="dzr-med-tab" data-dzr-mtab="s01_05">' + tx("Sains, Fasilitas &amp; Katalog (50)", "Science, Facility &amp; Catalog (50)") + '</button>' +
              '<button type="button" class="dzr-med-tab" data-dzr-mtab="s06_10">' + tx("5 Produk &amp; Partnership (50)", "5 Formulas &amp; Partnership (50)") + '</button>' +
              '<button type="button" class="dzr-med-tab" data-dzr-mtab="original">' + tx("Arsip Kemasan &amp; Foto Asli (" + ORIGINAL_VISUALS.length + ")", "Original Archive Photos (" + ORIGINAL_VISUALS.length + ")") + '</button>' +
              (KR_DETAIL_VISUALS.length > 0 ? '<button type="button" class="dzr-med-tab" data-dzr-mtab="krdetail">' + tx("Infografis Resmi Korea (" + KR_DETAIL_VISUALS.length + ")", "Korean Detail Specs (" + KR_DETAIL_VISUALS.length + ")") + '</button>' : '') +
            '</div>' +
            '<span id="dzr-med-count-lbl" style="font-family:var(--dzr-font-mono);font-size:12px;font-weight:700;color:var(--dzr-ink-muted);"></span>' +
          '</div>' +

          '<div class="dzr-med-grid" id="dzr-med-grid-mount"></div>' +
        '</div>' +
      '</section>';

    root.querySelectorAll("[data-dzr-mtab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTab = btn.getAttribute("data-dzr-mtab") || "all";
        renderGalleryItems();
      });
    });

    renderGalleryItems();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderMediaOrBeautyPage();
      if (window.DZR) DZR.onLangChange(renderMediaOrBeautyPage);
    });
  } else {
    renderMediaOrBeautyPage();
    if (window.DZR) DZR.onLangChange(renderMediaOrBeautyPage);
  }
})();
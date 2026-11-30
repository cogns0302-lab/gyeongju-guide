/* 대표 메뉴 사진 (메뉴 예시)
 * 가게 사진·가게 메뉴 사진은 촬영자에게 저작권이 있어 쓰지 않고, 같은 종류 음식의 위키미디어 공용 자유 라이선스 사진을 씁니다.
 * 화면에는 "메뉴 예시"로 표시합니다. 가게에서 받은 사진은 photos.js의 own에 넣으면 그 사진이 우선합니다.
 * dish: 음식 종류 → 사진 목록, menu: 가게 kid → 음식 종류
 */
GJ.photos = GJ.photos || { own: {}, list: {} };
GJ.photos.dish = {
 "yukhoebibimbap": [
  {
   "t": "Yukhoe-bibimbap (32013698315).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Yukhoe-bibimbap_%2832013698315%29.jpg/960px-Yukhoe-bibimbap_%2832013698315%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "bryan... from Taipei, Taiwan"
  },
  {
   "t": "Yukhoe-bibimbap (31896884871).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Yukhoe-bibimbap_%2831896884871%29.jpg/960px-Yukhoe-bibimbap_%2831896884871%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "bryan... from Taipei, Taiwan"
  },
  {
   "t": "Yukhoe Bibimbap.JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Yukhoe_Bibimbap.JPG/960px-Yukhoe_Bibimbap.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "hyolee2"
  }
 ],
 "galbijjim": [
  {
   "t": "Galbi-jjim 3.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Galbi-jjim_3.jpg/960px-Galbi-jjim_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "lazy fri13th"
  },
  {
   "t": "Galbi-jjim 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Galbi-jjim_2.jpg/960px-Galbi-jjim_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Chun Yip So"
  },
  {
   "t": "Korean braised beef short ribs-Galbijjim.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Korean_braised_beef_short_ribs-Galbijjim.jpg/960px-Korean_braised_beef_short_ribs-Galbijjim.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "by Junho Jung at Flickr from South Korea"
  }
 ],
 "kalguksu": [
  {
   "t": "Korean.noodle-Kalguksu-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Korean.noodle-Kalguksu-01.jpg/960px-Korean.noodle-Kalguksu-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "by jslander"
  },
  {
   "t": "Kalguksu 20230408 001.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Kalguksu_20230408_001.jpg/960px-Kalguksu_20230408_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mobius6"
  },
  {
   "t": "Kalguksu 20230430 001.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Kalguksu_20230430_001.jpg/960px-Kalguksu_20230430_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mobius6"
  },
  {
   "t": "Kalguksu 20230430 002.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Kalguksu_20230430_002.jpg/960px-Kalguksu_20230430_002.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mobius6"
  }
 ],
 "nakji": [
  {
   "t": "Nakji-bokkeum, Stir-Fried Octopus.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Nakji-bokkeum%2C_Stir-Fried_Octopus.jpg/960px-Nakji-bokkeum%2C_Stir-Fried_Octopus.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Korea.net / Korean Culture and Information Service"
  },
  {
   "t": "Nakji-bokkeum.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Nakji-bokkeum.jpg/960px-Nakji-bokkeum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "박家상민"
  },
  {
   "t": "Nakji-bokkeum 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Nakji-bokkeum_2.jpg/960px-Nakji-bokkeum_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "bryan..."
  },
  {
   "t": "Korean cuisine-Nakji bokkeum-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Korean_cuisine-Nakji_bokkeum-01.jpg/960px-Korean_cuisine-Nakji_bokkeum-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Beng Han Ho"
  }
 ],
 "kkomak": [
  {
   "t": "Bibimbap 7.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Bibimbap_7.jpg/960px-Bibimbap_7.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Chloe Lim"
  },
  {
   "t": "Bibimbap 6.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Bibimbap_6.jpg/960px-Bibimbap_6.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Chloe Lim"
  },
  {
   "t": "Korean.food-Bibimbap-02.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Korean.food-Bibimbap-02.jpg/960px-Korean.food-Bibimbap-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "abex (a flickr user)"
  }
 ],
 "tonkatsu": [
  {
   "t": "Tonkatsu of Kimukatsu.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Tonkatsu_of_Kimukatsu.jpg/960px-Tonkatsu_of_Kimukatsu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Minseong Kim"
  },
  {
   "t": "Tonkatsu mit asiatischem Krautsalat, Reis und Tonkatsusauce.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Tonkatsu_mit_asiatischem_Krautsalat%2C_Reis_und_Tonkatsusauce.jpg/960px-Tonkatsu_mit_asiatischem_Krautsalat%2C_Reis_und_Tonkatsusauce.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "HighSpirits74"
  },
  {
   "t": "Tonkatsu mashita spb.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Tonkatsu_mashita_spb.jpg/960px-Tonkatsu_mashita_spb.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Ecliptics"
  },
  {
   "t": "Tonkatsu by ayustety in Tokyo.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Tonkatsu_by_ayustety_in_Tokyo.jpg/960px-Tonkatsu_by_ayustety_in_Tokyo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "ayustety from Tokyo, Japan"
  }
 ],
 "mazesoba": [
  {
   "t": "Taiwan Mazesoba Kokoro.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Taiwan_Mazesoba_Kokoro.jpg/960px-Taiwan_Mazesoba_Kokoro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Totti"
  },
  {
   "t": "Mazesoba of Menya Hanabi.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Mazesoba_of_Menya_Hanabi.jpg/960px-Mazesoba_of_Menya_Hanabi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "LR0725"
  },
  {
   "t": "鶴舞一刻屋(20210806) 01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/%E9%B6%B4%E8%88%9E%E4%B8%80%E5%88%BB%E5%B1%8B%2820210806%29_01.jpg/960px-%E9%B6%B4%E8%88%9E%E4%B8%80%E5%88%BB%E5%B1%8B%2820210806%29_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "経済特区"
  },
  {
   "t": "Taiwan Mazesoba Maruwa.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Taiwan_Mazesoba_Maruwa.jpg/960px-Taiwan_Mazesoba_Maruwa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Totti"
  }
 ],
 "pasta": [
  {
   "t": "Spaghetti dish, Wine, Rostov-on-Don, Russia.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Spaghetti_dish%2C_Wine%2C_Rostov-on-Don%2C_Russia.jpg/960px-Spaghetti_dish%2C_Wine%2C_Rostov-on-Don%2C_Russia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Vyacheslav Argenberg"
  },
  {
   "t": "Spaghetti and bread.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Spaghetti_and_bread.jpg/960px-Spaghetti_and_bread.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Siratcha Singhachai"
  },
  {
   "t": "Liat Portal for Foodie Disorder - Spaghetti bolognese with peas.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Liat_Portal_for_Foodie_Disorder_-_Spaghetti_bolognese_with_peas.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Spaghetti_bolognese_with_peas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "HaJunkiyada"
  }
 ],
 "soba": [
  {
   "t": "Two bowls of soba noodles with chopsticks.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Two_bowls_of_soba_noodles_with_chopsticks.jpg/960px-Two_bowls_of_soba_noodles_with_chopsticks.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Shisma"
  },
  {
   "t": "Two bowls of soba noodles with chopsticks 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Two_bowls_of_soba_noodles_with_chopsticks_2.jpg/960px-Two_bowls_of_soba_noodles_with_chopsticks_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Shisma"
  }
 ],
 "ochazuke": [
  {
   "t": "Sake chazuke by matsukawa1971.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Sake_chazuke_by_matsukawa1971.jpg/960px-Sake_chazuke_by_matsukawa1971.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "matsukawa1971"
  },
  {
   "t": "Grilled Salmon and Ochazuke Set in Melbourne.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Grilled_Salmon_and_Ochazuke_Set_in_Melbourne.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 2.0",
   "by": "avlxyz from Melbourne"
  }
 ],
 "gopchang": [
  {
   "t": "Gopchang-jeongol.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Gopchang-jeongol.jpg/960px-Gopchang-jeongol.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "lazy fri13th"
  },
  {
   "t": "Gopchang closeup.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/8/89/Gopchang_closeup.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 4.0",
   "by": "donza"
  },
  {
   "t": "Gopchang-jeongol 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Gopchang-jeongol_2.jpg/960px-Gopchang-jeongol_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "lazy fri13th"
  },
  {
   "t": "Gopchang-jeongol 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Gopchang-jeongol_1.jpg/960px-Gopchang-jeongol_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "lazy fri13th"
  }
 ],
 "hoe": [
  {
   "t": "Korean.food-Hoe-02.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Korean.food-Hoe-02.jpg/960px-Korean.food-Hoe-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "by ebifry"
  },
  {
   "t": "Korean cuisine-Jangeo hoe-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Korean_cuisine-Jangeo_hoe-01.jpg/960px-Korean_cuisine-Jangeo_hoe-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Gilad Rom"
  },
  {
   "t": "Korean cuisine-Jeonbok hoe-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Korean_cuisine-Jeonbok_hoe-01.jpg/960px-Korean_cuisine-Jeonbok_hoe-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "egg (Hong, Yun Seon)"
  },
  {
   "t": "Korean.cuisine-Hoe-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Korean.cuisine-Hoe-01.jpg/960px-Korean.cuisine-Hoe-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "by LWY at flickr"
  }
 ],
 "dakbokkeum": [
  {
   "t": "Korean.food-Dakbokemtang-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Korean.food-Dakbokemtang-01.jpg/960px-Korean.food-Dakbokemtang-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "stuart_spivack (a flickr user)"
  },
  {
   "t": "Dakbokkeumtang and samgyetang.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Dakbokkeumtang_and_samgyetang.jpg/960px-Dakbokkeumtang_and_samgyetang.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "아사달"
  },
  {
   "t": "Daktoritang.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Daktoritang.jpg/960px-Daktoritang.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Brücke-Osteuropa"
  }
 ],
 "gimbap": [
  {
   "t": "Gimbap (pixabay).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Gimbap_%28pixabay%29.jpg/960px-Gimbap_%28pixabay%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "changupn"
  },
  {
   "t": "KTX gimbap-dosirak.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/KTX_gimbap-dosirak.jpg/960px-KTX_gimbap-dosirak.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Melsj"
  },
  {
   "t": "Bulgogi gimbap at Okja Restaurant, Milan, 2022 03.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Bulgogi_gimbap_at_Okja_Restaurant%2C_Milan%2C_2022_03.jpg/960px-Bulgogi_gimbap_at_Okja_Restaurant%2C_Milan%2C_2022_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Chiyako92"
  },
  {
   "t": "Gimbap 8.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Gimbap_8.jpg/960px-Gimbap_8.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Jordi Sanchez"
  }
 ],
 "mandu": [
  {
   "t": "Pan dumplings.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Pan_dumplings.jpg/960px-Pan_dumplings.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "SarKaLay စာကလေး"
  },
  {
   "t": "Korean mandu dumplings.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Korean_mandu_dumplings.jpg/960px-Korean_mandu_dumplings.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Piotrus"
  }
 ],
 "matcha": [
  {
   "t": "Matcha green tea latte art.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Matcha_green_tea_latte_art.jpg/960px-Matcha_green_tea_latte_art.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Jeff Nelson"
  },
  {
   "t": "Matcha Latte with Seasalt Cream.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Matcha_Latte_with_Seasalt_Cream.jpg/960px-Matcha_Latte_with_Seasalt_Cream.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "MichaellaaRubio"
  },
  {
   "t": "Matcha latte in tall glass.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Matcha_latte_in_tall_glass.jpg/960px-Matcha_latte_in_tall_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Derjochenmeyer"
  }
 ],
 "latte": [
  {
   "t": "Latte art.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Latte_art.jpg/960px-Latte_art.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Mortefot from Flickr"
  },
  {
   "t": "Latte art apple.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Latte_art_apple.jpg/960px-Latte_art_apple.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Cairnsm"
  },
  {
   "t": "Latte art at Balzac's.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Latte_art_at_Balzac%27s.jpg/960px-Latte_art_at_Balzac%27s.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Linda N. from Chicago, USA"
  }
 ],
 "handdrip": [
  {
   "t": "Coffee Pour Over Setup.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Coffee_Pour_Over_Setup.jpg/960px-Coffee_Pour_Over_Setup.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Cerebral726"
  },
  {
   "t": "Manual drip (pour-over) coffee.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Manual_drip_%28pour-over%29_coffee.jpg/960px-Manual_drip_%28pour-over%29_coffee.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Kim Sanso"
  },
  {
   "t": "Café coado.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Caf%C3%A9_coado.jpg/960px-Caf%C3%A9_coado.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Melsj"
  },
  {
   "t": "Coffee pour over using Hario cone.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Coffee_pour_over_using_Hario_cone.jpg/960px-Coffee_pour_over_using_Hario_cone.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 1.0",
   "by": "User:GorillaWarfare"
  }
 ],
 "cappuccino": [
  {
   "t": "Cappuccino and cookie.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Cappuccino_and_cookie.jpg/960px-Cappuccino_and_cookie.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "TricksterWildcat"
  },
  {
   "t": "Cappuccino 8.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Cappuccino_8.jpg/960px-Cappuccino_8.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Gaurav Dhwaj Khadka"
  },
  {
   "t": "Cappuccino 7.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Cappuccino_7.jpg/960px-Cappuccino_7.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Gaurav Dhwaj Khadka"
  },
  {
   "t": "Cappuccino at ARS Cafe.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Cappuccino_at_ARS_Cafe.jpg/960px-Cappuccino_at_ARS_Cafe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Robert Smith"
  }
 ],
 "einspanner": [
  {
   "t": "Milk Coffee 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Milk_Coffee_2.jpg/960px-Milk_Coffee_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Gaurav Dhwaj Khadka"
  },
  {
   "t": "Coffee with milk (563800).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Coffee_with_milk_%28563800%29.jpg/960px-Coffee_with_milk_%28563800%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "shixugang"
  },
  {
   "t": "Coffee with milk (563800) (cropped).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Coffee_with_milk_%28563800%29_%28cropped%29.jpg/960px-Coffee_with_milk_%28563800%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "shixugang"
  },
  {
   "t": "Milk Coffee 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Milk_Coffee_1.jpg/960px-Milk_Coffee_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Gaurav Dhwaj Khadka"
  }
 ],
 "icedcoffee": [
  {
   "t": "Iced coffee (Eiskaffee).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Iced_coffee_%28Eiskaffee%29.jpg/960px-Iced_coffee_%28Eiskaffee%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Anke Klitzing"
  },
  {
   "t": "Iced coffee (with special milk).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Iced_coffee_%28with_special_milk%29.jpg/960px-Iced_coffee_%28with_special_milk%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Ahri.boy"
  },
  {
   "t": "Iced Coffee 20240730-135859.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Iced_Coffee_20240730-135859.jpg/960px-Iced_Coffee_20240730-135859.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "RegionVisitor90"
  }
 ],
 "omija": [
  {
   "t": "Omija-cha 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Omija-cha_2.jpg/960px-Omija-cha_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "James Creegan"
  },
  {
   "t": "Omija-cha and yugwa.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Omija-cha_and_yugwa.jpg/960px-Omija-cha_and_yugwa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Chad Jimison"
  },
  {
   "t": "Omijacha.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Omijacha.jpg/960px-Omijacha.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Hyeon-Jeong Suk"
  },
  {
   "t": "Omija cha.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Omija_cha.jpg/960px-Omija_cha.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Korea.net"
  }
 ],
 "gyeongjubread": [
  {
   "t": "Hwangnam bread (cropped).JPG",
   "u": "https://upload.wikimedia.org/wikipedia/commons/9/93/Hwangnam_bread_%28cropped%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC0",
   "by": "ProjectManhattan"
  },
  {
   "t": "Hwangnam bread.JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Hwangnam_bread.JPG/960px-Hwangnam_bread.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "ProjectManhattan"
  },
  {
   "t": "Hwangnam-ppang 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Hwangnam-ppang_1.jpg/960px-Hwangnam-ppang_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "ecodallaluna"
  },
  {
   "t": "Korea-Gyeongju-Making Gyeongju bread-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Korea-Gyeongju-Making_Gyeongju_bread-01.jpg/960px-Korea-Gyeongju-Making_Gyeongju_bread-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 3.0",
   "by": "by Junho Jung at Flickr from South Korea"
  }
 ],
 "chalbori": [
  {
   "t": "Chalbori-ppang 3.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Chalbori-ppang_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 4.0",
   "by": "퓨라이트"
  },
  {
   "t": "Chalbori-ppang 2.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/2/29/Chalbori-ppang_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 4.0",
   "by": "퓨라이트"
  },
  {
   "t": "Chalbori-ppang 4.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Chalbori-ppang_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 4.0",
   "by": "퓨라이트"
  },
  {
   "t": "Chalbori-ppang 5.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/7/73/Chalbori-ppang_5.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 4.0",
   "by": "퓨라이트"
  }
 ],
 "tteok": [
  {
   "t": "Chapssal-tteok.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Chapssal-tteok.jpg/960px-Chapssal-tteok.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Jirka Matousek"
  },
  {
   "t": "Fried glutinous rice cake.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Fried_glutinous_rice_cake.jpg/960px-Fried_glutinous_rice_cake.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Fumikas Sagisavas"
  },
  {
   "t": "Three-color glutinous rice cake.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Three-color_glutinous_rice_cake.jpg/960px-Three-color_glutinous_rice_cake.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Fumikas Sagisavas"
  }
 ],
 "butterbar": [
  {
   "t": "Toffee blondies.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Toffee_blondies.jpg/960px-Toffee_blondies.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Bryan Ochalla"
  },
  {
   "t": "Banoffee Blondie - Brooklands Cafe 2026-09-23.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Banoffee_Blondie_-_Brooklands_Cafe_2026-09-23.jpg/960px-Banoffee_Blondie_-_Brooklands_Cafe_2026-09-23.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Peach blondie - ease 2025-08-29.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Peach_blondie_-_ease_2025-08-29.jpg/960px-Peach_blondie_-_ease_2025-08-29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Pistachio Blondie - Triple Point Coffee 2025-09-09.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Pistachio_Blondie_-_Triple_Point_Coffee_2025-09-09.jpg/960px-Pistachio_Blondie_-_Triple_Point_Coffee_2025-09-09.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  }
 ],
 "chocolate": [
  {
   "t": "Rocky Mountain chocolates.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Rocky_Mountain_chocolates.jpg/960px-Rocky_Mountain_chocolates.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Wilfredor"
  },
  {
   "t": "Chocolate truffle - Delacre.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Chocolate_truffle_-_Delacre.jpg/960px-Chocolate_truffle_-_Delacre.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "M0tty"
  },
  {
   "t": "Chocolate truffle - Godiva 01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Chocolate_truffle_-_Godiva_01.jpg/960px-Chocolate_truffle_-_Godiva_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "M0tty"
  },
  {
   "t": "Truffles with nuts and chocolate dusting in detail.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Truffles_with_nuts_and_chocolate_dusting_in_detail.jpg/960px-Truffles_with_nuts_and_chocolate_dusting_in_detail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "David Leggett"
  }
 ],
 "financier": [
  {
   "t": "Chocolate financier.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Chocolate_financier.jpg/960px-Chocolate_financier.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Syced"
  },
  {
   "t": "Two rectangular financiers.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Two_rectangular_financiers.jpg/960px-Two_rectangular_financiers.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "Kikaineko"
  },
  {
   "t": "Raspberry & Almond Financier - Bond Street Coffee 2025-03-14.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Raspberry_%26_Almond_Financier_-_Bond_Street_Coffee_2025-03-14.jpg/960px-Raspberry_%26_Almond_Financier_-_Bond_Street_Coffee_2025-03-14.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  }
 ],
 "pastry": [
  {
   "t": "A Danish Perspective.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/A_Danish_Perspective.jpg/960px-A_Danish_Perspective.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "Public domain",
   "by": "NASA"
  },
  {
   "t": "Glazed apple Danish.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Glazed_apple_Danish.jpg/960px-Glazed_apple_Danish.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "Peter Isotalo"
  },
  {
   "t": "Danish Roll Raisin.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Danish_Roll_Raisin.jpg/960px-Danish_Roll_Raisin.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Bajinra"
  },
  {
   "t": "Danish pastry.JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Danish_pastry.JPG/960px-Danish_pastry.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "RhinoMind"
  }
 ],
 "sipwon": [
  {
   "t": "10 won bread.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/10_won_bread.jpg/960px-10_won_bread.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Seefooddiet"
  }
 ],
 "hotteok": [
  {
   "t": "Korean snack-Hotteok-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Korean_snack-Hotteok-01.jpg/960px-Korean_snack-Hotteok-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "by yearofeats"
  },
  {
   "t": "Hotteok.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Hotteok.jpg/960px-Hotteok.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Korea.net / Korean Culture and Information Service"
  },
  {
   "t": "Hotteok 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Hotteok_1.jpg/960px-Hotteok_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Charles Haynes"
  },
  {
   "t": "Hotteok 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Hotteok_2.jpg/960px-Hotteok_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Sandra Vallaure"
  }
 ],
 "jjondeugi": [
  {
   "t": "Jjondeugi 01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Jjondeugi_01.jpg/960px-Jjondeugi_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Toobigtokale"
  },
  {
   "t": "Jjondeugi 02.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Jjondeugi_02.jpg/960px-Jjondeugi_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Toobigtokale"
  },
  {
   "t": "Baked taste jjondeugi.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/7/79/Baked_taste_jjondeugi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 3.0",
   "by": "Roadgo"
  }
 ],
 "corn": [
  {
   "t": "Plaza Solidaridad en Cuauhtémoc - Grilled corn - 1.JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Plaza_Solidaridad_en_Cuauht%C3%A9moc_-_Grilled_corn_-_1.JPG/960px-Plaza_Solidaridad_en_Cuauht%C3%A9moc_-_Grilled_corn_-_1.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Jarek Tuszyński"
  },
  {
   "t": "Plaza Solidaridad en Cuauhtémoc - Grilled corn - 2.JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Plaza_Solidaridad_en_Cuauht%C3%A9moc_-_Grilled_corn_-_2.JPG/960px-Plaza_Solidaridad_en_Cuauht%C3%A9moc_-_Grilled_corn_-_2.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Jarek Tuszyński"
  },
  {
   "t": "Grilled Corn (Unsplash).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Grilled_Corn_%28Unsplash%29.jpg/960px-Grilled_Corn_%28Unsplash%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Dragne Marius marius_dragne"
  }
 ],
 "dakgangjeong": [
  {
   "t": "Dak-gangjeong 5.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Dak-gangjeong_5.jpg/960px-Dak-gangjeong_5.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Debbie Tingzon"
  },
  {
   "t": "Dak-gangjeong 3.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Dak-gangjeong_3.jpg/960px-Dak-gangjeong_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "hyun chun kim"
  }
 ],
 "motsunabe": [
  {
   "t": "Motsunabe.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Motsunabe.jpg/960px-Motsunabe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "w:ja:利用者:Hykw-a4"
  },
  {
   "t": "Motsunabe 002.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Motsunabe_002.jpg/960px-Motsunabe_002.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "徳永涼"
  },
  {
   "t": "Motsunabe - Japan - August 2014.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Motsunabe_-_Japan_-_August_2014.jpg/960px-Motsunabe_-_Japan_-_August_2014.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 3.0",
   "by": "nesnad"
  }
 ],
 "sashimi": [
  {
   "t": "Kawahagi sashimi with liver sauce.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Kawahagi_sashimi_with_liver_sauce.jpg/960px-Kawahagi_sashimi_with_liver_sauce.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Jpatokal"
  },
  {
   "t": "SASHIMI or raw sliced fishes 2024-05-06.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/SASHIMI_or_raw_sliced_fishes_2024-05-06.jpg/960px-SASHIMI_or_raw_sliced_fishes_2024-05-06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "Public domain",
   "by": "ウィキ太郎"
  },
  {
   "t": "Kibinago sashimi by jetalone in Kagoshima.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Kibinago_sashimi_by_jetalone_in_Kagoshima.jpg/960px-Kibinago_sashimi_by_jetalone_in_Kagoshima.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "jetalone from Izakaya Izumi in Kagoshima, Kagoshima, at a restaurant. HHR3+WG 鹿児"
  }
 ],
 "okonomiyaki": [
  {
   "t": "Okonomiyaki 001.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Okonomiyaki_001.jpg/960px-Okonomiyaki_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "ume-y"
  },
  {
   "t": "Okonomiyaki with tomato and cheeze (4716607523).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Okonomiyaki_with_tomato_and_cheeze_%284716607523%29.jpg/960px-Okonomiyaki_with_tomato_and_cheeze_%284716607523%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "pelican from Tokyo, Japan"
  },
  {
   "t": "Okonomiyaki 008.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Okonomiyaki_008.jpg/960px-Okonomiyaki_008.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Ocdp"
  }
 ],
 "yakitori": [
  {
   "t": "Cooking yakitori.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Cooking_yakitori.jpg/960px-Cooking_yakitori.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "竹麦魚(Searobin)"
  },
  {
   "t": "BEST YAKITORI in local Japan.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/BEST_YAKITORI_in_local_Japan.jpg/960px-BEST_YAKITORI_in_local_Japan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Yoshiko Kikuraku"
  },
  {
   "t": "Yakitori - Tora.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Yakitori_-_Tora.jpg/960px-Yakitori_-_Tora.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Francesc Fort"
  }
 ],
 "sundubu": [
  {
   "t": "Korean stew-Sundubu jjigae-05.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Korean_stew-Sundubu_jjigae-05.jpg/960px-Korean_stew-Sundubu_jjigae-05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "by titanium22"
  },
  {
   "t": "Sundubu-jjigae with beef in Annandale, Virginia.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Sundubu-jjigae_with_beef_in_Annandale%2C_Virginia.jpg/960px-Sundubu-jjigae_with_beef_in_Annandale%2C_Virginia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "Ser Amantio di Nicolao"
  },
  {
   "t": "Sundubu jjigae with seafood and beef from Lighthouse Tofu.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Sundubu_jjigae_with_seafood_and_beef_from_Lighthouse_Tofu.jpg/960px-Sundubu_jjigae_with_seafood_and_beef_from_Lighthouse_Tofu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Ser Amantio di Nicolao"
  },
  {
   "t": "Sundubu jjigae with seafood and beef from Lighthouse Tofu 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Sundubu_jjigae_with_seafood_and_beef_from_Lighthouse_Tofu_2.jpg/960px-Sundubu_jjigae_with_seafood_and_beef_from_Lighthouse_Tofu_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Ser Amantio di Nicolao"
  }
 ],
 "makchang": [
  {
   "t": "Makchang.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Makchang.jpg/960px-Makchang.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "채지형"
  },
  {
   "t": "Korean Makchang.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Korean_Makchang.jpg/960px-Korean_Makchang.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "Public domain",
   "by": "Merkurix at English Wikipedia"
  },
  {
   "t": "Korean.food-Makchang-04.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Korean.food-Makchang-04.jpg/960px-Korean.food-Makchang-04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "by ~Mers"
  },
  {
   "t": "Makchang-gui.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Makchang-gui.jpg/960px-Makchang-gui.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Michael Sean Gallagher"
  }
 ],
 "cocktail": [
  {
   "t": "Gin and Tonic with ingredients.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Gin_and_Tonic_with_ingredients.jpg/960px-Gin_and_Tonic_with_ingredients.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "NotFromUtrecht"
  },
  {
   "t": "Gin and tonic cocktail with wedge of lime.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Gin_and_tonic_cocktail_with_wedge_of_lime.jpg/960px-Gin_and_tonic_cocktail_with_wedge_of_lime.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Davidnuescheler"
  },
  {
   "t": "Gin and tonic with victorian vat.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Gin_and_tonic_with_victorian_vat.jpg/960px-Gin_and_tonic_with_victorian_vat.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Keeezawa"
  },
  {
   "t": "Gin and tonic at Hard Truth - June 2022 - Sarah Stierch.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Gin_and_tonic_at_Hard_Truth_-_June_2022_-_Sarah_Stierch.jpg/960px-Gin_and_tonic_at_Hard_Truth_-_June_2022_-_Sarah_Stierch.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Missvain"
  }
 ],
 "mojito": [
  {
   "t": "Mojito, Mazatlán, 30 de noviembre de 2022.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Mojito%2C_Mazatl%C3%A1n%2C_30_de_noviembre_de_2022.jpg/960px-Mojito%2C_Mazatl%C3%A1n%2C_30_de_noviembre_de_2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "El Nuevo Doge"
  },
  {
   "t": "Virgin Mojito 01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Virgin_Mojito_01.jpg/960px-Virgin_Mojito_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Pratishkhedekar"
  },
  {
   "t": "Virgin Mojito 02.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Virgin_Mojito_02.jpg/960px-Virgin_Mojito_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Pratishkhedekar"
  },
  {
   "t": "Playa y mojito en Puerto Rico.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Playa_y_mojito_en_Puerto_Rico.jpg/960px-Playa_y_mojito_en_Puerto_Rico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "saragoldsmith"
  }
 ],
 "wine": [
  {
   "t": "Wine being poured into a glass.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Wine_being_poured_into_a_glass.jpg/960px-Wine_being_poured_into_a_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Fabio Ingrosso"
  },
  {
   "t": "Red and white wine in glass.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/a/af/Red_and_white_wine_in_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 2.5",
   "by": "André Karwath"
  },
  {
   "t": "020260524 140002 Red wine in glass.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/020260524_140002_Red_wine_in_glass.jpg/960px-020260524_140002_Red_wine_in_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Auctor quaerendae"
  }
 ],
 "beer": [
  {
   "t": "Wheat beers König Ludwig Weissbier + Paulaner Weißbier at Strandbad in Mannheim.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Wheat_beers_K%C3%B6nig_Ludwig_Weissbier_%2B_Paulaner_Wei%C3%9Fbier_at_Strandbad_in_Mannheim.jpg/960px-Wheat_beers_K%C3%B6nig_Ludwig_Weissbier_%2B_Paulaner_Wei%C3%9Fbier_at_Strandbad_in_Mannheim.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Nemracc"
  },
  {
   "t": "Brewery Weismainer Püls-Bräu in Weismain, wheat beer + pilsner.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Brewery_Weismainer_P%C3%BCls-Br%C3%A4u_in_Weismain%2C_wheat_beer_%2B_pilsner.jpg/960px-Brewery_Weismainer_P%C3%BCls-Br%C3%A4u_in_Weismain%2C_wheat_beer_%2B_pilsner.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Nemracc"
  },
  {
   "t": "Weizenbier.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Weizenbier.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 3.0",
   "by": "Trexer"
  },
  {
   "t": "Tucher Weissbier.JPG",
   "u": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Tucher_Weissbier.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 3.0",
   "by": "Usien"
  }
 ],
 "stout": [
  {
   "t": "Stout.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/9/94/Stout.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "Public domain",
   "by": "Jon Sullivan"
  },
  {
   "t": "Stadin Panimo Double Oat Malt Stout.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Stadin_Panimo_Double_Oat_Malt_Stout.jpg/960px-Stadin_Panimo_Double_Oat_Malt_Stout.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Antti T. Nissinen"
  }
 ],
 "creampasta": [
  {
   "t": "Espaguetis carbonara.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Espaguetis_carbonara.jpg/960px-Espaguetis_carbonara.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Javier Somoza"
  },
  {
   "t": "Spaghetti Carbonara with Japanese Raw Egg.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Spaghetti_Carbonara_with_Japanese_Raw_Egg.jpg/960px-Spaghetti_Carbonara_with_Japanese_Raw_Egg.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Rigatoni Alla Carbonara - Pinocchio 2023-07-04.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Rigatoni_Alla_Carbonara_-_Pinocchio_2023-07-04.jpg/960px-Rigatoni_Alla_Carbonara_-_Pinocchio_2023-07-04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Carbonara, Ostia Antica.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Carbonara%2C_Ostia_Antica.jpg/960px-Carbonara%2C_Ostia_Antica.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "philip.mallis"
  }
 ],
 "lotusrice": [
  {
   "t": "연잎밥 (2).JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/%EC%97%B0%EC%9E%8E%EB%B0%A5_%282%29.JPG/960px-%EC%97%B0%EC%9E%8E%EB%B0%A5_%282%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Jocelyndurrey"
  },
  {
   "t": "연잎밥 (1).JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/%EC%97%B0%EC%9E%8E%EB%B0%A5_%281%29.JPG/960px-%EC%97%B0%EC%9E%8E%EB%B0%A5_%281%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Jocelyndurrey"
  },
  {
   "t": "Yeonnip-bap 1.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/1/12/Yeonnip-bap_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 2.0 kr",
   "by": "델제수"
  },
  {
   "t": "Yeonnip-bap.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/d/de/Yeonnip-bap.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 4.0",
   "by": "Dr 방원장"
  }
 ],
 "risotto": [
  {
   "t": "Risotto de gambas, restaurant Danieli (Vienne, Autriche).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Risotto_de_gambas%2C_restaurant_Danieli_%28Vienne%2C_Autriche%29.jpg/960px-Risotto_de_gambas%2C_restaurant_Danieli_%28Vienne%2C_Autriche%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Benoît Prieur"
  },
  {
   "t": "Risotto Weihnachten 2020 13.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Risotto_Weihnachten_2020_13.jpg/960px-Risotto_Weihnachten_2020_13.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Burkhard Mücke"
  },
  {
   "t": "Risotto with truffles in Saudi Arabia.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Risotto_with_truffles_in_Saudi_Arabia.jpg/960px-Risotto_with_truffles_in_Saudi_Arabia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Marifer Veloz"
  },
  {
   "t": "Risotto - lemon onion ham.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Risotto_-_lemon_onion_ham.jpg/960px-Risotto_-_lemon_onion_ham.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Infrogmation of New Orleans"
  }
 ],
 "burrata": [
  {
   "t": "Burrata2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Burrata2.jpg/960px-Burrata2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Popo le Chien"
  },
  {
   "t": "Burrata - Nanninella.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Burrata_-_Nanninella.jpg/960px-Burrata_-_Nanninella.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Burrata topping 01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Burrata_topping_01.jpg/960px-Burrata_topping_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Birgit Fostervold"
  }
 ],
 "galbi": [
  {
   "t": "Korean.food-Galbi-03.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Korean.food-Galbi-03.jpg/960px-Korean.food-Galbi-03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "ayustety (a flickr user)"
  },
  {
   "t": "Dwaeji-galbi-gui 3.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Dwaeji-galbi-gui_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 4.0",
   "by": "대경라이프"
  },
  {
   "t": "Dwaeji-galbi-gui-ssam.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Dwaeji-galbi-gui-ssam.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 4.0",
   "by": "대경라이프"
  },
  {
   "t": "Galbi-gui 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Galbi-gui_1.jpg/960px-Galbi-gui_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "김태경"
  }
 ],
 "grilledfish": [
  {
   "t": "Grilled mackerel on a BBQ.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Grilled_mackerel_on_a_BBQ.jpg/960px-Grilled_mackerel_on_a_BBQ.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "Kernow Skies"
  },
  {
   "t": "Salty grilled mackerel lunch of Yoshinoya.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Salty_grilled_mackerel_lunch_of_Yoshinoya.jpg/960px-Salty_grilled_mackerel_lunch_of_Yoshinoya.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "毒島みるく"
  },
  {
   "t": "Japanese-style grilled mackerel rice on HU440 (20230807153229).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Japanese-style_grilled_mackerel_rice_on_HU440_%2820230807153229%29.jpg/960px-Japanese-style_grilled_mackerel_rice_on_HU440_%2820230807153229%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "N509FZ"
  }
 ],
 "onionsoup": [
  {
   "t": "French Onion Soup Sainte-Foy-Tarentaise, Rhône-Alpes, France - 2022-02-16.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/French_Onion_Soup_Sainte-Foy-Tarentaise%2C_Rh%C3%B4ne-Alpes%2C_France_-_2022-02-16.jpg/960px-French_Onion_Soup_Sainte-Foy-Tarentaise%2C_Rh%C3%B4ne-Alpes%2C_France_-_2022-02-16.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "WestportWiki"
  },
  {
   "t": "Mmm...onion soup (5344349906).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Mmm...onion_soup_%285344349906%29.jpg/960px-Mmm...onion_soup_%285344349906%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "jeffreyw"
  },
  {
   "t": "French onion soup - Boston, MA.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/French_onion_soup_-_Boston%2C_MA.jpg/960px-French_onion_soup_-_Boston%2C_MA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Daderot"
  }
 ],
 "pizza": [
  {
   "t": "Margherita Originale.JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Margherita_Originale.JPG/960px-Margherita_Originale.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "Mario56"
  },
  {
   "t": "Pizza-napoletana.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Pizza-napoletana.jpg/960px-Pizza-napoletana.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Fabryx98"
  },
  {
   "t": "Margherita pizza on plate.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Margherita_pizza_on_plate.jpg/960px-Margherita_pizza_on_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Shisma"
  },
  {
   "t": "Margherita pizza on plate 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Margherita_pizza_on_plate_2.jpg/960px-Margherita_pizza_on_plate_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Shisma"
  }
 ],
 "pizza2": [
  {
   "t": "Pizza quattro formaggi at restaurant, Chalk Farm Road, London.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Pizza_quattro_formaggi_at_restaurant%2C_Chalk_Farm_Road%2C_London.jpg/960px-Pizza_quattro_formaggi_at_restaurant%2C_Chalk_Farm_Road%2C_London.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Ewan Munro from London, UK"
  },
  {
   "t": "Pizza Quattro Formaggi con Penne (120FAITH 4149).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Pizza_Quattro_Formaggi_con_Penne_%28120FAITH_4149%29.jpg/960px-Pizza_Quattro_Formaggi_con_Penne_%28120FAITH_4149%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Janko Hoener"
  },
  {
   "t": "Pizza quattro formaggi at restaurant in Chernihiv.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Pizza_quattro_formaggi_at_restaurant_in_Chernihiv.jpg/960px-Pizza_quattro_formaggi_at_restaurant_in_Chernihiv.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Nickispeaki"
  },
  {
   "t": "Four Cheese - Pizza 500 2023-11-10.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Four_Cheese_-_Pizza_500_2023-11-10.jpg/960px-Four_Cheese_-_Pizza_500_2023-11-10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  }
 ],
 "xiaolongbao": [
  {
   "t": "Xiao Long Bao by Junhao!.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Xiao_Long_Bao_by_Junhao%21.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 2.0",
   "by": "Junhao!"
  },
  {
   "t": "Xiaolongbao-breakfast.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Xiaolongbao-breakfast.jpg/960px-Xiaolongbao-breakfast.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Darrylsnow"
  },
  {
   "t": "Xiaolongbao Shanghai.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Xiaolongbao_Shanghai.jpg/960px-Xiaolongbao_Shanghai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Robigasp"
  },
  {
   "t": "2019-02-22 Xiaolongbao in \"Taste Of Shanghai\" restaurant, Sydney, Australia.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/2019-02-22_Xiaolongbao_in_%22Taste_Of_Shanghai%22_restaurant%2C_Sydney%2C_Australia.jpg/960px-2019-02-22_Xiaolongbao_in_%22Taste_Of_Shanghai%22_restaurant%2C_Sydney%2C_Australia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Maksym Kozlenko"
  }
 ],
 "sushi": [
  {
   "t": "Various sushi, beautiful October night at midnight.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Various_sushi%2C_beautiful_October_night_at_midnight.jpg/960px-Various_sushi%2C_beautiful_October_night_at_midnight.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Yumi Kimura"
  },
  {
   "t": "2007feb-sushi-odaiba-manytypes.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/2007feb-sushi-odaiba-manytypes.jpg/960px-2007feb-sushi-odaiba-manytypes.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.5",
   "by": "Nesnad"
  },
  {
   "t": "Sushi mini set 01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Sushi_mini_set_01.jpg/960px-Sushi_mini_set_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Pannet"
  }
 ],
 "icecream": [
  {
   "t": "Matcha ice cream 001.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Matcha_ice_cream_001.jpg/960px-Matcha_ice_cream_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "City Foodsters"
  },
  {
   "t": "Handmade Matcha ice cream - Rawlab.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Handmade_Matcha_ice_cream_-_Rawlab.jpg/960px-Handmade_Matcha_ice_cream_-_Rawlab.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Green tea ice cream.JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Green_tea_ice_cream.JPG/960px-Green_tea_ice_cream.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.5",
   "by": "Terence Ong"
  },
  {
   "t": "Green tea ice cream 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Green_tea_ice_cream_1.jpg/960px-Green_tea_ice_cream_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "egg (Hong, Yun Seon)"
  }
 ],
 "parfait": [
  {
   "t": "Matcha parfait at dessert parlour in Brisbane.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Matcha_parfait_at_dessert_parlour_in_Brisbane.jpg/960px-Matcha_parfait_at_dessert_parlour_in_Brisbane.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Misaochan2"
  },
  {
   "t": "抹茶豪華聖代, 108 MATCHA SARO 抹茶茶廊, 一〇八抹茶茶廊, 108 MATCHA SARO, 台北 (15440371501).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/%E6%8A%B9%E8%8C%B6%E8%B1%AA%E8%8F%AF%E8%81%96%E4%BB%A3%2C_108_MATCHA_SARO_%E6%8A%B9%E8%8C%B6%E8%8C%B6%E5%BB%8A%2C_%E4%B8%80%E3%80%87%E5%85%AB%E6%8A%B9%E8%8C%B6%E8%8C%B6%E5%BB%8A%2C_108_MATCHA_SARO%2C_%E5%8F%B0%E5%8C%97_%2815440371501%29.jpg/960px-%E6%8A%B9%E8%8C%B6%E8%B1%AA%E8%8F%AF%E8%81%96%E4%BB%A3%2C_108_MATCHA_SARO_%E6%8A%B9%E8%8C%B6%E8%8C%B6%E5%BB%8A%2C_%E4%B8%80%E3%80%87%E5%85%AB%E6%8A%B9%E8%8C%B6%E8%8C%B6%E5%BB%8A%2C_108_MATCHA_SARO%2C_%E5%8F%B0%E5%8C%97_%2815440371501%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "bryan... from Taipei, Taiwan"
  },
  {
   "t": "アニーのアイスクリーム屋さんのアイスクリーム(抹茶フェアに惹かれて)2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/%E3%82%A2%E3%83%8B%E3%83%BC%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%A0%E5%B1%8B%E3%81%95%E3%82%93%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%A0%28%E6%8A%B9%E8%8C%B6%E3%83%95%E3%82%A7%E3%82%A2%E3%81%AB%E6%83%B9%E3%81%8B%E3%82%8C%E3%81%A6%292.jpg/960px-%E3%82%A2%E3%83%8B%E3%83%BC%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%A0%E5%B1%8B%E3%81%95%E3%82%93%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%A0%28%E6%8A%B9%E8%8C%B6%E3%83%95%E3%82%A7%E3%82%A2%E3%81%AB%E6%83%B9%E3%81%8B%E3%82%8C%E3%81%A6%292.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "経済特区"
  },
  {
   "t": "アニーのアイスクリーム屋さんのアイスクリーム(抹茶フェアに惹かれて).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/%E3%82%A2%E3%83%8B%E3%83%BC%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%A0%E5%B1%8B%E3%81%95%E3%82%93%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%A0%28%E6%8A%B9%E8%8C%B6%E3%83%95%E3%82%A7%E3%82%A2%E3%81%AB%E6%83%B9%E3%81%8B%E3%82%8C%E3%81%A6%29.jpg/960px-%E3%82%A2%E3%83%8B%E3%83%BC%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%A0%E5%B1%8B%E3%81%95%E3%82%93%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%A0%28%E6%8A%B9%E8%8C%B6%E3%83%95%E3%82%A7%E3%82%A2%E3%81%AB%E6%83%B9%E3%81%8B%E3%82%8C%E3%81%A6%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "経済特区"
  }
 ],
 "tteokbokki": [
  {
   "t": "Korean.snacks-Tteokbokki-08.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Korean.snacks-Tteokbokki-08.jpg/960px-Korean.snacks-Tteokbokki-08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "by jetalone (flickr)"
  }
 ],
 "hodu": [
  {
   "t": "Hodugwaja.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Hodugwaja.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 2.0 kr",
   "by": "parkyang1021"
  }
 ],
 "jjolmyeon": [
  {
   "t": "Boiled jjolmyeon.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Boiled_jjolmyeon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 2.0 kr",
   "by": "딸기맘양갱이"
  },
  {
   "t": "Boiled jjolmyeon 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Boiled_jjolmyeon_1.jpg/960px-Boiled_jjolmyeon_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0 kr",
   "by": "데드님"
  },
  {
   "t": "Boiled jjolmyeon 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Boiled_jjolmyeon_2.jpg/960px-Boiled_jjolmyeon_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0 kr",
   "by": "데드님"
  },
  {
   "t": "Boiled jjolmyeon 3.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/5/50/Boiled_jjolmyeon_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 2.0 kr",
   "by": "몽상가"
  }
 ],
 "milmyeon": [
  {
   "t": "Busan Milmyeon 20200522 001.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Busan_Milmyeon_20200522_001.jpg/960px-Busan_Milmyeon_20200522_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mobius6"
  },
  {
   "t": "Milmyeon.png",
   "u": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Milmyeon.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 3.0",
   "by": "Busangiants"
  },
  {
   "t": "Milmyeon.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Milmyeon.jpg/960px-Milmyeon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Minseong Kim"
  }
 ],
 "jjinbbang": [
  {
   "t": "Jjinppang 3.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Jjinppang_3.jpg/960px-Jjinppang_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "Charles Haynes"
  },
  {
   "t": "Jjinppang 1.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Jjinppang_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 2.0",
   "by": "Charles Haynes"
  }
 ],
 "saltbread": [
  {
   "t": "Salt bread (sold at supermarkets in Otaru).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Salt_bread_%28sold_at_supermarkets_in_Otaru%29.jpg/960px-Salt_bread_%28sold_at_supermarkets_in_Otaru%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "Public domain",
   "by": "User:逃亡者 (ja:利用者:逃亡者)"
  },
  {
   "t": "Small Salted Bread Produts.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Small_Salted_Bread_Produts.jpg/960px-Small_Salted_Bread_Produts.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Иван"
  },
  {
   "t": "A sandwich made with a Korean-style salt bread (sogeumbbang).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/A_sandwich_made_with_a_Korean-style_salt_bread_%28sogeumbbang%29.jpg/960px-A_sandwich_made_with_a_Korean-style_salt_bread_%28sogeumbbang%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Jujuheee0408"
  }
 ],
 "cake": [
  {
   "t": "Strawberry Cake.JPG",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Strawberry_Cake.JPG/960px-Strawberry_Cake.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "Public domain",
   "by": "David"
  },
  {
   "t": "Fresh strawberry roll cake - Ikigai Coffee 2024-03-31.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Fresh_strawberry_roll_cake_-_Ikigai_Coffee_2024-03-31.jpg/960px-Fresh_strawberry_roll_cake_-_Ikigai_Coffee_2024-03-31.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Strawberry cream cake - Rawlab 2025-08-31.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Strawberry_cream_cake_-_Rawlab_2025-08-31.jpg/960px-Strawberry_cream_cake_-_Rawlab_2025-08-31.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Strawberry cake, Ehrenbach.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Strawberry_cake%2C_Ehrenbach.jpg/960px-Strawberry_cake%2C_Ehrenbach.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Gerda Arendt"
  }
 ],
 "jjamppong": [
  {
   "t": "Jjamppong-sujebi 2.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/4/42/Jjamppong-sujebi_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 4.0",
   "by": "대경라이프"
  },
  {
   "t": "Samseon jjamppong.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Samseon_jjamppong.jpg/960px-Samseon_jjamppong.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 4.0",
   "by": "Kjoonlee"
  },
  {
   "t": "Jjamppong 4.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Jjamppong_4.jpg/960px-Jjamppong_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Vee Satayamas"
  },
  {
   "t": "Jjamppong 20241006 001.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Jjamppong_20241006_001.jpg/960px-Jjamppong_20241006_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mobius6"
  }
 ],
 "dandan": [
  {
   "t": "担担面 Dandan noodles.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/%E6%8B%85%E6%8B%85%E9%9D%A2_Dandan_noodles.jpg/960px-%E6%8B%85%E6%8B%85%E9%9D%A2_Dandan_noodles.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Sharon Ang"
  },
  {
   "t": "Dandan Noodles.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Dandan_Noodles.jpg/960px-Dandan_Noodles.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "ZhengZhou"
  },
  {
   "t": "Dandan noodles (擔擔麵).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Dandan_noodles_%28%E6%93%94%E6%93%94%E9%BA%B5%29.jpg/960px-Dandan_noodles_%28%E6%93%94%E6%93%94%E9%BA%B5%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "NeoBatfreak"
  },
  {
   "t": "Dan-dan noodles, Shanghai.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Dan-dan_noodles%2C_Shanghai.jpg/960px-Dan-dan_noodles%2C_Shanghai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "Steven G. Johnson"
  }
 ],
 "tsukemen": [
  {
   "t": "Tsukemen (Dipping Ramen) - Goemon Ramen Bar 2023-07-16.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Tsukemen_%28Dipping_Ramen%29_-_Goemon_Ramen_Bar_2023-07-16.jpg/960px-Tsukemen_%28Dipping_Ramen%29_-_Goemon_Ramen_Bar_2023-07-16.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Tsukemen (Dipping Ramen) - Goemon Ramen Bar 2023-06-06.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Tsukemen_%28Dipping_Ramen%29_-_Goemon_Ramen_Bar_2023-06-06.jpg/960px-Tsukemen_%28Dipping_Ramen%29_-_Goemon_Ramen_Bar_2023-06-06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Tsukemen at a Tokyo restaurant.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Tsukemen_at_a_Tokyo_restaurant.jpg/960px-Tsukemen_at_a_Tokyo_restaurant.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "City Foodsters"
  },
  {
   "t": "Tsukemen bowls.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Tsukemen_bowls.jpg/960px-Tsukemen_bowls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Douglas Perkins"
  }
 ],
 "ramen": [
  {
   "t": "Shoyu Ramen.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Shoyu_Ramen.jpg/960px-Shoyu_Ramen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Guilhem Vellut"
  },
  {
   "t": "Shoyu ramen - Goemon Ramen Bar 2024-01-26.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Shoyu_ramen_-_Goemon_Ramen_Bar_2024-01-26.jpg/960px-Shoyu_ramen_-_Goemon_Ramen_Bar_2024-01-26.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Shoyu Ramen（Tokyo Ramen） - 01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Shoyu_Ramen%EF%BC%88Tokyo_Ramen%EF%BC%89_-_01.jpg/960px-Shoyu_Ramen%EF%BC%88Tokyo_Ramen%EF%BC%89_-_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Quercus acuta"
  },
  {
   "t": "Niboshi Shoyu Ramen, Nishimaki-ryu, Niigata, Niigata, Japan, November 2021.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Niboshi_Shoyu_Ramen%2C_Nishimaki-ryu%2C_Niigata%2C_Niigata%2C_Japan%2C_November_2021.jpg/960px-Niboshi_Shoyu_Ramen%2C_Nishimaki-ryu%2C_Niigata%2C_Niigata%2C_Japan%2C_November_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Tail furry"
  }
 ],
 "finedining": [
  {
   "t": "Pan seared scallops with grilled asparagus fine dining appetizer.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Pan_seared_scallops_with_grilled_asparagus_fine_dining_appetizer.jpg/960px-Pan_seared_scallops_with_grilled_asparagus_fine_dining_appetizer.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Wiki.cullin"
  }
 ],
 "shawarma": [
  {
   "t": "Shawarma-sandwich-01.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Shawarma-sandwich-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 2.0",
   "by": "Vera Yu and David Li"
  },
  {
   "t": "Shawarma 3.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Shawarma_3.jpg/960px-Shawarma_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Vis M"
  },
  {
   "t": "Shawarma 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Shawarma_2.jpg/960px-Shawarma_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Vis M"
  }
 ],
 "galbitang": [
  {
   "t": "Korean soup-Galbitang-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Korean_soup-Galbitang-01.jpg/960px-Korean_soup-Galbitang-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "stu_spivack"
  },
  {
   "t": "Beef Galbitang - Kmoon Korean Kitchen 2026-11-09.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Beef_Galbitang_-_Kmoon_Korean_Kitchen_2026-11-09.jpg/960px-Beef_Galbitang_-_Kmoon_Korean_Kitchen_2026-11-09.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Andy Li"
  },
  {
   "t": "Galbitang 갈비탕 beeniru.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Galbitang_%EA%B0%88%EB%B9%84%ED%83%95_beeniru.jpg/960px-Galbitang_%EA%B0%88%EB%B9%84%ED%83%95_beeniru.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "Beeniru"
  },
  {
   "t": "Korean soup-Galbitang-02.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Korean_soup-Galbitang-02.jpg/960px-Korean_soup-Galbitang-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Ayier"
  }
 ],
 "mulhoe": [
  {
   "t": "Korean cuisine-Jeju-Jari mulhoe-Sliced raw damselfish with spicy sauce-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Korean_cuisine-Jeju-Jari_mulhoe-Sliced_raw_damselfish_with_spicy_sauce-01.jpg/960px-Korean_cuisine-Jeju-Jari_mulhoe-Sliced_raw_damselfish_with_spicy_sauce-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "by Tong-Seob Kim at Flickr from Incheon, South Korea"
  },
  {
   "t": "Mulhoe 1.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/1/11/Mulhoe_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 4.0",
   "by": "대경라이프"
  },
  {
   "t": "Mulhoe 2.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/5/54/Mulhoe_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 4.0",
   "by": "대경라이프"
  }
 ],
 "hanwoo": [
  {
   "t": "Hanu 4.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Hanu_4.jpg/960px-Hanu_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0 kr",
   "by": "Park Jong-jin"
  },
  {
   "t": "Hanu.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Hanu.jpg/960px-Hanu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "mycrefun"
  },
  {
   "t": "Hanu 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Hanu_2.jpg/960px-Hanu_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0 kr",
   "by": "Park Jong-jin"
  }
 ],
 "tteokgalbi": [
  {
   "t": "Tteok-galbi 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Tteok-galbi_1.jpg/960px-Tteok-galbi_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "anokarina"
  },
  {
   "t": "Tteok-galbi.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Tteok-galbi.jpg/960px-Tteok-galbi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "https://pixabay.com/users/ArgentumFerrum-990817/ ArgentumFerrum]"
  },
  {
   "t": "Korean meat dish ddeokgalbi 01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Korean_meat_dish_ddeokgalbi_01.jpg/960px-Korean_meat_dish_ddeokgalbi_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mar del Este"
  }
 ],
 "kongguk": [
  {
   "t": "Korean noodles-Kongguksu-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Korean_noodles-Kongguksu-01.jpg/960px-Korean_noodles-Kongguksu-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "egg (Hong, Yun Seon)"
  },
  {
   "t": "Kong-guksu made from Paju Jangdan Beans.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Kong-guksu_made_from_Paju_Jangdan_Beans.jpg/960px-Kong-guksu_made_from_Paju_Jangdan_Beans.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Hyeonyoung Lee 21"
  },
  {
   "t": "Kong-guksu 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Kong-guksu_2.jpg/960px-Kong-guksu_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "chomjong"
  },
  {
   "t": "Kong-guksu 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Kong-guksu_1.jpg/960px-Kong-guksu_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "chomjong"
  }
 ],
 "hanjeongsik": [
  {
   "t": "Korean cuisine-Hanjeongsik-05.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Korean_cuisine-Hanjeongsik-05.jpg/960px-Korean_cuisine-Hanjeongsik-05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "by Richy! at flickr"
  },
  {
   "t": "Korean cuisine-Hanjeongsik-06.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Korean_cuisine-Hanjeongsik-06.jpg/960px-Korean_cuisine-Hanjeongsik-06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "by jetohs"
  },
  {
   "t": "Korean cuisine-Hanjeongsik-03.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Korean_cuisine-Hanjeongsik-03.jpg/960px-Korean_cuisine-Hanjeongsik-03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "egg (Hong, Yun Seon)"
  }
 ],
 "hoedeopbap": [
  {
   "t": "Korean food-Hoedeopbap-01.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Korean_food-Hoedeopbap-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 2.0",
   "by": "Alpha"
  },
  {
   "t": "Hoedeopbap (raw fish rice bowl).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Hoedeopbap_%28raw_fish_rice_bowl%29.jpg/960px-Hoedeopbap_%28raw_fish_rice_bowl%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Lisy_"
  },
  {
   "t": "Korean cuisine-Hoedeopbap-02.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Korean_cuisine-Hoedeopbap-02.jpg/960px-Korean_cuisine-Hoedeopbap-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "irrational cat"
  },
  {
   "t": "Korean cuisine-Hoedeopbap-01.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Korean_cuisine-Hoedeopbap-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 2.0",
   "by": "irrational cat"
  }
 ],
 "samgyeopsal": [
  {
   "t": "Korean.cuisine-Samgyeopsal-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Korean.cuisine-Samgyeopsal-01.jpg/960px-Korean.cuisine-Samgyeopsal-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "by hellochris"
  },
  {
   "t": "Samgyeopsal in Sual.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Samgyeopsal_in_Sual.jpg/960px-Samgyeopsal_in_Sual.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Trixia De Guzman"
  },
  {
   "t": "020250903 samgyeopsal.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/020250903_samgyeopsal.jpg/960px-020250903_samgyeopsal.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Marsilar"
  },
  {
   "t": "Samgyeopsal dinner 2.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Samgyeopsal_dinner_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 4.0",
   "by": "에그란"
  }
 ],
 "ojingeo": [
  {
   "t": "Ojingeo-bokkeum 3.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Ojingeo-bokkeum_3.jpg/960px-Ojingeo-bokkeum_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 2.0",
   "by": "bryan..."
  },
  {
   "t": "Ojingeo-bokkeum 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Ojingeo-bokkeum_1.jpg/960px-Ojingeo-bokkeum_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "lazy fri13th"
  },
  {
   "t": "Ojingeo-bokkeum 4.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Ojingeo-bokkeum_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY-SA 4.0",
   "by": "대경라이프"
  },
  {
   "t": "Sil-ojingeo-chae-bokkeum.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Sil-ojingeo-chae-bokkeum.jpg/960px-Sil-ojingeo-chae-bokkeum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Hyeon-Jeong Suk"
  }
 ],
 "pork": [
  {
   "t": "Dwaeji-bulgogi 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Dwaeji-bulgogi_2.jpg/960px-Dwaeji-bulgogi_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "chomjong"
  },
  {
   "t": "Dwaeji-bulgogi 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Dwaeji-bulgogi_1.jpg/960px-Dwaeji-bulgogi_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "chomjong"
  },
  {
   "t": "Dwaeji bulgogi with ssamjang and kimchi.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Dwaeji_bulgogi_with_ssamjang_and_kimchi.jpg/960px-Dwaeji_bulgogi_with_ssamjang_and_kimchi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "User:Teemeah"
  },
  {
   "t": "Korean barbeque-Maeun dwaeji bulgogi-01.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Korean_barbeque-Maeun_dwaeji_bulgogi-01.jpg/960px-Korean_barbeque-Maeun_dwaeji_bulgogi-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "by lwy"
  }
 ],
 "padthai": [
  {
   "t": "Phat Thai kung Chang Khien street stall.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Phat_Thai_kung_Chang_Khien_street_stall.jpg/960px-Phat_Thai_kung_Chang_Khien_street_stall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 3.0",
   "by": "Takeaway"
  },
  {
   "t": "Phat thai - Chiang Mai - 2017-07-08 (002).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Phat_thai_-_Chiang_Mai_-_2017-07-08_%28002%29.jpg/960px-Phat_thai_-_Chiang_Mai_-_2017-07-08_%28002%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Iudexvivorum"
  },
  {
   "t": "Thai Charoen Phat Thai - 2017-04-15 (038).jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Thai_Charoen_Phat_Thai_-_2017-04-15_%28038%29.jpg/960px-Thai_Charoen_Phat_Thai_-_2017-04-15_%28038%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC0",
   "by": "Iudexvivorum"
  }
 ],
 "yukhoe": [
  {
   "t": "Yukhoe 1.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/9/98/Yukhoe_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 4.0",
   "by": "donza"
  },
  {
   "t": "Yukhoe a1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Yukhoe_a1.jpg/960px-Yukhoe_a1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "CYAN"
  },
  {
   "t": "Malgogi-yukhoe 2.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/1/16/Malgogi-yukhoe_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 2.0 kr",
   "by": "사람냄새"
  },
  {
   "t": "Yukhoe 2.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Yukhoe_2.jpg/960px-Yukhoe_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "lazy fri13th"
  }
 ],
 "jajangmyeon": [
  {
   "t": "Jajangmyeon 1.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Jajangmyeon_1.jpg/960px-Jajangmyeon_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY 2.0",
   "by": "Debbie Tingzon"
  },
  {
   "t": "Jajangmyeon Museum 20230430 012.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Jajangmyeon_Museum_20230430_012.jpg/960px-Jajangmyeon_Museum_20230430_012.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mobius6"
  },
  {
   "t": "Jajangmyeon Museum 20230430 013.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Jajangmyeon_Museum_20230430_013.jpg/960px-Jajangmyeon_Museum_20230430_013.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mobius6"
  }
 ],
 "makguksu": [
  {
   "t": "Deulkkae makguksu 20220501 001.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Deulkkae_makguksu_20220501_001.jpg/960px-Deulkkae_makguksu_20220501_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mobius6"
  },
  {
   "t": "Deulkkae makguksu 20220501 002.jpg",
   "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Deulkkae_makguksu_20220501_002.jpg/960px-Deulkkae_makguksu_20220501_002.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "lic": "CC BY-SA 4.0",
   "by": "Mobius6"
  },
  {
   "t": "Korean.food-Makguksu-01.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Korean.food-Makguksu-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 2.0",
   "by": "pcamp (a flickr user)"
  },
  {
   "t": "Korean noodles-Makguksu-02.jpg",
   "u": "https://upload.wikimedia.org/wikipedia/commons/8/83/Korean_noodles-Makguksu-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "lic": "CC BY 2.0",
   "by": "pcamp"
  }
 ]
};
GJ.photos.menu = {"658428":"pizza2","8014452":"hanjeongsik","8894721":"mandu","9055130":"gimbap","9423268":"tteok","9953708":"mandu","9959009":"kongguk","10108226":"milmyeon","10341223":"sundubu","11478131":"ojingeo","11807645":"gimbap","11892180":"hanwoo","11992908":"jjamppong","13101482":"handdrip","13718224":"hoedeopbap","14872778":"ramen","15376998":"yukhoe","17399928":"mulhoe","19454026":"pasta","21474812":"jjolmyeon","22051589":"pork","22079525":"hanwoo","23012857":"kalguksu","25632984":"jjinbbang","26348190":"gyeongjubread","26452348":"chocolate","26519092":"gyeongjubread","44342375":"cocktail","44449198":"hotteok","55609343":"pastry","61643188":"wine","110950651":"beer","112902500":"okonomiyaki","142766589":"beer","154069571":"matcha","167883954":"icecream","172390361":"burrata","270866250":"tteokgalbi","280983434":"hoe","378994932":"butterbar","379555183":"mandu","387363769":"parfait","404780243":"tteokbokki","433901433":"gimbap","499095614":"xiaolongbao","511748464":"shawarma","523596256":"latte","552697804":"padthai","568293136":"motsunabe","599889357":"einspanner","613988721":"kalguksu","622705005":"soba","629678257":"samgyeopsal","632306474":"kkomak","645252856":"padthai","684936409":"latte","701742753":"gimbap","706141719":"pizza","725002926":"makguksu","730708466":"cappuccino","745553893":"sundubu","811570825":"yakitori","819889244":"sashimi","822374476":"tonkatsu","825009109":"gimbap","878135740":"galbitang","896695086":"dakbokkeum","918960599":"financier","938842256":"sipwon","996116331":"makchang","1006812325":"jajangmyeon","1012514158":"gyeongjubread","1030489619":"saltbread","1035777242":"lotusrice","1051074748":"yukhoe","1054251976":"dakgangjeong","1098902263":"beer","1107275635":"icedcoffee","1116548501":"grilledfish","1191678313":"latte","1220338325":"onionsoup","1225998161":"omija","1226956744":"galbi","1329866414":"sipwon","1335858493":"yukhoebibimbap","1350119258":"financier","1354847830":"corn","1363391265":"cake","1472040368":"finedining","1477500433":"stout","1526605585":"latte","1536107652":"mojito","1541688056":"galbi","1550261336":"einspanner","1593013454":"sundubu","1605081116":"tsukemen","1658828535":"sushi","1677972702":"creampasta","1710719597":"chalbori","1735867277":"gopchang","1757275119":"ochazuke","1783751879":"pizza","1829878522":"mandu","1848220059":"galbijjim","1868165341":"galbijjim","1894459600":"jjondeugi","1924498640":"mazesoba","1951659824":"hodu","1952344699":"galbijjim","2006190067":"samgyeopsal","2023623666":"nakji","2101796009":"risotto","2112822794":"dandan"};

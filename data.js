// Каталог для мини-приложения. Источники: посты канала @AngelsInvestment и каталог angels-investment.com (24.12.2026).
// op: варианты оплаты [взнос $, платёж в месяц $, подпись]. est: платёж рассчитан примерно (ипотека 20%, 10 лет, ~8%).
// g: live = жить, rent = сдавать, inv = вложить. src: ny = новогодняя акция, tg = пост в канале, site = сайт.
const SITE='https://www.angels-investment.com';
const TG='https://t.me/AngelsInvestment/';
const BOT='https://t.me/AngelsInv_bot?start=app';
const est=p=>Math.round(p*0.8*0.01213);
window.CATALOG=[
 // Новогодние акции
 {n:'ЖК Hisni',c:'Тбилиси',d:'Исани',img:'img/hisni.jpg',tag:'Скидка 14%',price:143636,op:[[7182,479,'рассрочка 30 мес.'],[0,718,'без взноса']],g:['live','inv'],src:'ny',url:BOT,note:'1+1, 16 этаж, вид на Мтацминду'},
 {n:'Terrametric',c:'Тбилиси',d:'Крцаниси',img:'img/ter.jpg',tag:'Терраса в подарок',price:258601,op:[[51720,2456,'ипотека 10 лет']],g:['live'],src:'ny',url:TG+'286',note:'146 м², бассейн, вид на город'},
 {n:'Chantan',c:'Тбилиси',d:'ул. Маяковского',img:'img/chan.jpg',tag:'Без взноса',price:80100,op:[[0,760,'рассрочка']],g:['rent','inv','live'],src:'ny',url:BOT,note:'Студия от Biograpi Living'},
 {n:'Metropol Parallel',c:'Батуми',d:'Аллея Героев',img:'img/par.jpg',tag:'0% на 17 месяцев',price:85337,op:[[0,5020,'рассрочка 17 мес.'],[17067,1000,'ипотека 5 лет']],g:['rent','inv'],src:'ny',url:BOT,note:'1+1, 51 м², до 31 декабря'},
 {n:'ЖК Imperial',c:'Батуми',d:'Центр',img:'img/imp.jpg',tag:'Последняя такая',price:82950,op:[[8295,790,'42 мес. без процентов']],g:['rent','inv','live'],src:'ny',url:BOT,note:'47 м², клубный дом у моря'},
 // Посты канала
 {n:'VR Vake Sky Tower',c:'Тбилиси',d:'Ваке',img:'',tag:'Аренда ≈$12 456 в год',price:101120,op:[[30336,1089,'65 мес.']],g:['rent','inv'],src:'tg',url:TG+'37',note:'Студии в самом высоком доме Кавказа'},
 {n:'Клубный дом в центре',c:'Тбилиси',d:'Исторический центр',img:'',tag:'$3 258 за м²',price:266900,op:[[50000,Math.round(216900*0.01213),'ипотека']],est:1,g:['live','inv'],src:'tg',url:TG+'78',note:'81,6 м², почти готовый дом'},
 {n:'Urban East',c:'Тбилиси',d:'Исани',img:SITE+'/urban-east/hero.jpg',tag:'Цена старта $1 130 за м²',price:88931,op:[[17786,est(88931),'ипотека']],est:1,g:['inv','rent'],src:'tg',url:TG+'118',note:'2+1, 78,7 м², ранний пресейл'},
 {n:'1+1 с террасой',c:'Тбилиси',d:'10 минут до центра',img:'',tag:'Взнос 5%',price:134028,op:[[6701,670,'рассрочка']],g:['live'],src:'tg',url:TG+'128',note:'65 м², терраса 16,5 м², Wissol Group'},
 {n:'Sakeni',c:'Тбилиси',d:'Сабуртало',img:SITE+'/sakeni/hero.jpg',tag:'22 этаж',price:203072,op:[[10154,3385,'6 мес., затем ипотека']],g:['live','inv'],src:'tg',url:TG+'159',note:'1+1, 64,6 м², бассейн 25 м'},
 {n:'Квартира с кабинетом',c:'Тбилиси',d:'Крцаниси',img:'',tag:'Для работы из дома',price:228000,op:[[68400,2022,'ипотека 10 лет']],g:['live'],src:'tg',url:TG+'195',note:'Потолки 3,4 м, клубное лобби'},
 {n:'Сабуртало ниже рынка',c:'Тбилиси',d:'Сабуртало',img:'',tag:'На $34 000 дешевле',price:102900,op:[[20580,est(102900),'ипотека']],est:1,g:['inv','rent','live'],src:'tg',url:TG+'202',note:'68,6 м² по $1 500 за м²'},
 {n:'Вид на горы',c:'Тбилиси',d:'Тбилиси',img:'',tag:'Ипотека от 6,5%',price:110000,op:[[22000,999,'ипотека 10 лет']],g:['live','rent'],src:'tg',url:TG+'29',note:'6 месяцев каникул по платежам'},
 // Каталог сайта
 {n:'IKON',c:'Батуми',d:'Батуми',img:SITE+'/ikon/hero.jpg',tag:'0% на 36 месяцев',price:53440,op:[[5344,1336,'рассрочка 36 мес.']],g:['rent','inv'],src:'site',url:SITE+'/ru/properties/ikon',note:'От 33 м², сдача 2027'},
 {n:'Corall Seaside',c:'Батуми',d:'У моря',img:SITE+'/corall/hero.jpg',tag:'Взнос 10%',price:69600,op:[[6960,928,'до конца 2031']],g:['rent','inv'],src:'site',url:SITE+'/ru/properties/corall',note:'От 28 м², курортный комплекс'},
 {n:'Silk Towers',c:'Батуми',d:'Батуми',img:SITE+'/silk-towers/hero.jpg',tag:'От 28 м²',price:106933,op:[[21387,est(106933),'ипотека']],est:1,g:['rent','inv'],src:'site',url:SITE+'/ru/properties/silk-towers',note:'Апартаменты у моря'},
 {n:'Next Oriental',c:'Тбилиси',d:'Тбилиси',img:SITE+'/oriental/facade-main.webp',tag:'0% до 2029',price:95160,op:[[9516,2379,'рассрочка до 2029']],g:['live','inv'],src:'site',url:SITE+'/ru/properties/next-oriental',note:'От 36,6 м², сдача 2028'},
 {n:'Spanish Quarter',c:'Тбилиси',d:'Исани',img:SITE+'/spanish-quarter/facade-street.jpg',tag:'Доходность от 11%',price:102495,op:[[30749,5979,'до декабря 2027']],g:['rent','inv'],src:'site',url:SITE+'/ru/properties/spanish-quarter',note:'От 38,6 м²'},
 {n:'Zion Krtsanisi',c:'Тбилиси',d:'Крцаниси',img:SITE+'/zion/facade-autumn.jpg',tag:'Рассрочка 0%',price:106000,op:[[21200,est(106000),'ипотека']],est:1,g:['live'],src:'site',url:SITE+'/ru/properties/zion-krtsanisi',note:'Клубный дом, сдача 2027'},
 {n:'Coordinate',c:'Тбилиси',d:'Тбилиси',img:SITE+'/coordinate/facade.jpg',tag:'46 месяцев',price:108492,op:[[10849,2122,'рассрочка 46 мес.']],g:['live'],src:'site',url:SITE+'/ru/properties/coordinate',note:'От 65,2 м², сдача 2029'},
 {n:'King Tamar',c:'Тбилиси',d:'Сабуртало',img:SITE+'/king-tamar/facade-night.jpg',tag:'Доходность ≈13%',price:118253,op:[[11825,3548,'рассрочка 30 мес.']],g:['inv','rent'],src:'site',url:SITE+'/ru/properties/king-tamar',note:'От 39,5 м², сдача 2029'},
 {n:'Tbilisi Downtown',c:'Тбилиси',d:'Центр',img:SITE+'/next/facade-main.jpg',tag:'Доходность 10-12%',price:161325,op:[[24199,7618,'рассрочка до 2028']],g:['rent','inv'],src:'site',url:SITE+'/ru/properties/tbilisi-downtown-next',note:'От 58 м²'},
 {n:'VR Krtsanisi Resort',c:'Тбилиси',d:'Крцаниси',img:SITE+'/vr-krtsanisi/facade-pool.webp',tag:'Доходность ≈14%',price:133900,op:[[26780,est(133900),'ипотека']],est:1,g:['rent','inv'],src:'site',url:SITE+'/ru/properties/vr-krtsanisi',note:'От 51,5 м²'},
 {n:'MomaLiV',c:'Тбилиси',d:'Чугурети',img:SITE+'/momaliv/facade-main.jpg',tag:'Сдача в 2026',price:179200,op:[[35840,est(179200),'ипотека']],est:1,g:['live'],src:'site',url:SITE+'/ru/properties/momaliv',note:'Клубный дом на 64 квартиры'},
 {n:'Monolith Green City',c:'Тбилиси',d:'Тбилиси',img:SITE+'/monolith-green-city/hero-aerial.jpg',tag:'Дом готов',price:63050,op:[[12610,est(63050),'ипотека']],est:1,g:['rent','live'],src:'site',url:SITE+'/ru/properties/monolith-green-city',note:'Сдавать можно сразу после ремонта'},
 {n:'Mindeli',c:'Тбилиси',d:'Сабуртало',img:SITE+'/mindeli/hero.jpg',tag:'Дом сдан',price:98350,op:[[19670,est(98350),'ипотека']],est:1,g:['live','rent'],src:'site',url:SITE+'/ru/properties/mindeli',note:'Шесть сданных корпусов'},
 {n:'Isani Park',c:'Тбилиси',d:'Исани',img:SITE+'/isani-park/hero.jpg',tag:'Квартал с парком',price:89817,op:[[17963,est(89817),'ипотека']],est:1,g:['live'],src:'site',url:SITE+'/ru/properties/isani-park',note:'От 61 м²'},
 {n:'Mozaika',c:'Тбилиси',d:'Тбилиси',img:SITE+'/mozaika/hero.jpg',tag:'От 32 м²',price:76626,op:[[15325,est(76626),'ипотека']],est:1,g:['live','rent'],src:'site',url:SITE+'/ru/properties/mozaika',note:'Biograpi Living'},
 {n:'Libretto',c:'Тбилиси',d:'Ваке',img:SITE+'/libretto/hero.jpg',tag:'Премиум в Ваке',price:220043,op:[[44009,est(220043),'ипотека']],est:1,g:['live','inv'],src:'site',url:SITE+'/ru/properties/libretto',note:'От 43 м²'},
 {n:'Bare',c:'Тбилиси',d:'Старый город',img:SITE+'/bare/hero.jpg',tag:'Посуточная аренда',price:121616,op:[[24323,est(121616),'ипотека']],est:1,g:['rent'],src:'site',url:SITE+'/ru/properties/bare',note:'Туристы круглый год'},
 {n:'Matiani',c:'Тбилиси',d:'Дидубе',img:SITE+'/matiani/hero.jpg',tag:'От 40 м²',price:84178,op:[[16836,est(84178),'ипотека']],est:1,g:['live'],src:'site',url:SITE+'/ru/properties/matiani',note:'Biograpi Living'},
 {n:'Daira',c:'Тбилиси',d:'Ортачала',img:SITE+'/daira/hero.jpg',tag:'Посуточная аренда',price:76084,op:[[15217,est(76084),'ипотека']],est:1,g:['rent','inv'],src:'site',url:SITE+'/ru/properties/daira',note:'Туристический район'},
 {n:'Gardani',c:'Тбилиси',d:'Глдани',img:SITE+'/gardani/hero.jpg',tag:'От $48 015',price:48015,op:[[9603,est(48015),'ипотека']],est:1,g:['live','rent'],src:'site',url:SITE+'/ru/properties/gardani',note:'Рядом метро'},
 {n:'Bloom Bagebi',c:'Тбилиси',d:'Багеби',img:SITE+'/bloom-bagebi/facade-main.jpg',tag:'Рост +10-15% после сдачи',price:188760,op:[[15000,Math.round(173760*0.01213),'ипотека']],est:1,g:['inv','live'],src:'site',url:SITE+'/ru/properties/bloom-bagebi',note:'Рядом парк, сдача 2026'}
];

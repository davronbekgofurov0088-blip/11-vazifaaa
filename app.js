// ==========================================================================
// 71.Oddiy avtomobil 4ta yo’lovchi va 1ta havdovchini o’z ichiga
// olishi mumkin. Bundan kelib chiqib safarga chiqish uchun
// odamlar soni aniq bo’lsa funksiya kamida nechta avtomobil
// kerakligini qaytarsin.
// function sayohat(odamlar) {
// // code...
// }
// Namuna:
// sayohat(5) 1
// sayohat(11) 3
// sayohat(0) 0


function sayohat(odamlar) {
    return Math.ceil(odamlar / 5);
}

console.log(sayohat(5));
console.log(sayohat(11));
console.log(sayohat(0));


// ==========================================================================
// 72.Funksiyatekshirisin,agarungaberilganstringdabo’shjoy
// mavjudbo’lsatrueqaytarsin,aksholdafalse.
// functionboshJoy(str){
// //code...
// }
// Namuna:
// boshJoy("hello") false
// boshJoy("hello,world") true
// boshJoy("") true
// boshJoy("") false
// boshJoy(",./!@#") false


function boshJoy(str) {
    return str.includes(" ");
}

console.log(boshJoy("hello"));
console.log(boshJoy("hello, world"));
console.log(boshJoy(""));
console.log(boshJoy(",./!@#"));


// ==========================================================================
// 73.Funksiyabironqutiningolchamlarima’lumotlariniobject
// sifatidaqabulqiladi. funksiyaushbuqutininghajminiqaytarib
// bersin.Hajm=Balandlik*Eni*Uzunlik
// functionhajm(quti){
// //code...
// }
// Namuna:
// hajm({width:2,length:5,height:1}) 10
// hajm({width:4,length:2,height:2}) 16
// hajm({width:2,length:3,height:5}) 30


function hajm(quti) {
    return quti.width * quti.length * quti.height;
}

console.log(hajm({ width: 2, length: 5, height: 1 }));
console.log(hajm({ width: 4, length: 2, height: 2 }));
console.log(hajm({ width: 2, length: 3, height: 5 }));


// ==========================================================================
// 74.Funksiyason1,son2vamassivqabulqiladi.Funksiyaushbu
// massivni ichidanson1dankattavason2dankichiksonlarni
// ajratibolibyangimassivqaytarsin.Bundason1doimson2dan
// kichik.
// functionsonlar(son1,son2,arr){
// //code...
// }
// Namuna:
// sonlar(3,8,[1,5,95,0,4,7]) [5,4,7]
// sonlar(1,10,[1,10,25,8,11,6]) [8,6]
// sonlar(7,32,[1,2,3,78]) []


function sonlar(son1, son2, arr) {
    return arr.filter(son => son > son1 && son < son2);
}

console.log(sonlar(3, 8, [1, 5, 95, 0, 4, 7]));
console.log(sonlar(1, 10, [1, 10, 25, 8, 11, 6]));
console.log(sonlar(7, 32, [1, 2, 3, 78]));


// ==========================================================================
// 75.Funksiyamassivqabulqiladi.Ushbufunksiyaungaberilgan
// massivelementlarigamoso’rindajoylashganelementlarning
// turinisaqlaganmassivqaytarsin.
// functionturlar(arr){
// //code...
// }
// Namuna:
// turlar([1,2,"null",[]])
// ["number","number","string","object"]
// turlar(["214",true,false,2,2.15,[],null])
// ["string","boolean","boolean","number","number",
// "object","object"]
// turlar([21.1,"float","array",["Iamarray"],null,
// true,214])
// ["number","string","string","object","object",
// "boolean","number"]


function turlar(arr) {
    return arr.map(element => typeof element);
}

console.log(turlar([1, 2, "null", []]));

console.log(turlar(["214", true, false, 2, 2.15, [], null]));


// ==========================================================================
// 76.Funskiyastringvanumberqabulqiladi. Funksiyaushbu
// stringniberilgansonmiqdorichaqayta-qaytayozibnatijani
// stringko’rinishidaqaytarsin.
// functionqaytarString(str,miqdor){
// //code...
// }
// Namuna:
// qaytarString("Mubashir",2) "MubashirMubashir"
// qaytarString("Matt",3) "MattMattMatt"
// qaytarString(1990,7) "NotAString!!"


function qaytarString(str, miqdor) {
    if (typeof str !== "string") {
        return "NotAString!!";
    }

    return str.repeat(miqdor);
}

console.log(qaytarString("Mubashir", 2));
console.log(qaytarString("Matt", 3));
console.log(qaytarString(1990, 7));


// ==========================================================================
// 77.Funksiyagaso’zkiritilsa,agarushbuso’zko’plikdabo’lsa
// funksiyatrueqaytarsin,aksholdafalse.
// functionkoplik(str){
// //code...
// }
// Namuna:
// koplik("daraxtlar") true
// koplik("meva") false
// koplik("odamlar") true
// koplik("o'quvchi") false


function koplik(str) {
    return str.endsWith("lar");
}

console.log(koplik("daraxtlar"));
console.log(koplik("meva"));
console.log(koplik("odamlar"));
console.log(koplik("o'quvchi"));


// ==========================================================================
// 78.Funksiyastringqabulqiladi.Ushbufunksiyaushbustringni
// boshvaoxirgiharflarinibirlashtirganstringniqaytarsin.
// functionboshOxiri(str){
// //code...
// }
// Namuna:
// boshOxiri("ganesh") "gh"
// boshOxiri("kali") "ki"
// boshOxiri("shiva") "sa"
// boshOxiri("vishnu") "vu"
// boshOxiri("durga") "da"


function boshOxiri(str) {
    if (str.length === 0) return "";
    return str[0] + str[str.length - 1];
}

console.log(boshOxiri("ganesh"));
console.log(boshOxiri("kali"));
console.log(boshOxiri("shiva"));
console.log(boshOxiri("vishnu"));
console.log(boshOxiri("durga"));


// ==========================================================================
// 79.Jon so’zni qiynalib talaffuz qiladi. Masalan quyosh so’zini
// qu…qu…quyoshdeb,daraxtso’zini da… da… daraxtdeb, ya’ni
// boshida 2 marta so’zini 2ta harfini aytadi keyin hammasini.
// Agar funksiya string kiritilsa xuddi shunday formatda string
// qaytarsin.
// function sozAytish(word) {
// // code...
// }
// Namuna:
// sozAytish("incredible") 
// sozAytish("enthusiastic") 
// enthusiastic"
// "in... in... incredible"
// "en... en...
// sozAytish("outstanding") 
// "ou... ou... outstanding"


function sozAytish(word) {
    const boshQismi = word.slice(0, 2);
    return `${boshQismi}... ${boshQismi}... ${word}`;
}

console.log(sozAytish("incredible"));
console.log(sozAytish("enthusiastic"));
console.log(sozAytish("outstanding"));


// ==========================================================================
// 80.Quyidaga namunani kuzatgan holda funksiya yasang.
// Namuna:
// ahvol("happy") 
// ahvol("sad") 
// ahvol() 
// "Today, I am feeling happy"
// "Today, I am feeling sad"
// "Today, I am feeling neutral"


function ahvol(feeling = "neutral") {
    return `Today, I am feeling ${feeling}`;
}

console.log(ahvol("happy"));
console.log(ahvol("sad"));
console.log(ahvol());


// ==========================================================================
// 81.Funksiyaga so’z berilsa, ushbu funksiya ushbu so’zda nechta
// bo’g’in borligini aytsin.
// functionbogin(word){
// //code...
// }
// Namuna:
// bogin("Hehehehehehe") 6
// bogin("bobobobobobobobo") 8
// bogin("NANANA") 3


function bogin(word) {
    return (word.match(/[aeiou]/gi) || []).length;
}
console.log(bogin("hehehehehehehe"))
console.log(bogin("bobobobobobobobobo"))
console.log(bogin("nanana"))


// ==========================================================================
// 82.FunskiyagabelgikiritilsaushbubelginingASCIIkodini
// qaytarsin.
// functionascii(belgi){
// //code...
// }
// Namuna:
// ascii("A") 65
// ascii("m") 109
// ascii("[") 91
// ascii("\") 92


function ascii(belgi) {
    return belgi.charCodeAt(0);
}

console.log(ascii("A"));
console.log(ascii("m"));
console.log(ascii("["));
console.log(ascii("\\"));


// ==========================================================================
// 83.Funksiyaga2taso’zberiladi,anashu2taso’zbir-birigateng
// bo’lsatrueqaytsin,aksholdafalse.Bundaikkalaso’ziningkatta
// yokikichikharflardayozilganiahamiyatsizdeboling.
// functiontengmi(soz1,soz2){
// //code...
// }
// Namuna:
// tengmi("hello","hELLo") true
// tengmi("motive","emotive") false
// tengmi("venom","VENOM") true
// tengmi("mask","mAskinG") false


function tengmi(soz1, soz2) {
    return soz1.toLowerCase() === soz2.toLowerCase();
}

console.log(tengmi("hello", "hELLo"));
console.log(tengmi("motive", "emotive"));
console.log(tengmi("venom", "VENOM"));
console.log(tengmi("mask", "mAskinG"));


// ==========================================================================
// 84.Funksiyagaso’zberilsa, funksiyaushbuso’ziningnechta
// belgidan iborat ekanligini qaytarsin. Bunda string.length
// propertisizdanfoydalanishmumkinemas!!!
// functionbelgiSoni(word){
// //code...
// }
// Namuna:
// belgiSoni("HelloWorld") 11
// belgiSoni("Edabit") 6
// belgiSoni("washyourhands!") 16


function belgiSoni(word) {
    let soni = 0;

    for (const belgi of word) {
        soni++;
    }

    return soni;
}

console.log(belgiSoni("HelloWorld"));
console.log(belgiSoni("Edabit"));
console.log(belgiSoni("washyourhands!"));


// ==========================================================================
// 85. Karonavirusdantuzalganlarsoni, yangikasallanganlar
// soni vahozirdakasallar soni natijalari qo’limizdamavjud.
// Tuzalganlarsonivayangikasallarsoniharkunibirxilnatija.
// Funksiyanechakundankeyinbarchatuzalishiniqaytarsin.
// Namuna:
// endCorona(4000,2000,77000) 39
// endCorona(3000,2000,50699) 51
// endCorona(30000,25000,390205) 79


function endCorona(tuzalganlar, yangiKasallar, kasallar) {
    return Math.ceil(kasallar / (tuzalganlar - yangiKasallar));
}

console.log(endCorona(4000, 2000, 77000));
console.log(endCorona(3000, 2000, 50699));
console.log(endCorona(30000, 25000, 390205));


// ==========================================================================
// 86.Quyidaginamunanikuzatganholdafunkisyayasang.
// Namuna:
// namuna([2,5,3]) [4,10,6]
// namuna([1,86,-5]) [2,172,-10]
// namuna([5,382,0]) [10,764,0]


function namuna(arr) {
    return arr.map(son => son * 2);
}

console.log(namuna([2, 5, 3]));
console.log(namuna([1, 86, -5]));
console.log(namuna([5, 382, 0]));


// ==========================================================================
// 87.Funksiyaso’zlarmassiviniqabulqiladi.Funksiyaanashu
// so’zlarninguzunligidaniboratbo’lganyangimassivqaytarsin.
// Namuna:
// wordLengths(["hello","world"]) [5,5]
// wordLengths(["Halloween","Thanksgiving",
// "Christmas"]) [9,12,9]
// wordLengths(["She","sells","seashells","down",
// "by","the","seashore"]) [3,5,9,4,2,3,8]


function wordLengths(words) {
    return words.map(word => word.length);
}

console.log(wordLengths(["hello", "world"]));
console.log(wordLengths(["Halloween", "Thanksgiving", "Christmas"]));
console.log(wordLengths(["She", "sells", "seashells", "down", "by", "the", "seashore"]));


// ==========================================================================
// 88.Taksikilometriga1000so’mdanhaqoladi.Lekinbirinchi
// kilometri4000so’m.Agarfunksiyataksigato’langanyakuniy
// summani qabul qilsa. Funksiya taksiningnechakilometr
// yurganiniqaytarsin.
// Namuna:
// taksi(4000) 1
// taksi(7000) 4
// taksi(5000) 2


function taksi(summa) {
    return 1 + (summa - 4000) / 1000;
}

console.log(taksi(4000));
console.log(taksi(7000));
console.log(taksi(5000));


// ==========================================================================
// 89.Funksiyamatnqabuqilsa,ushbufunksiyaushbumatnda“d”
// harfinechimartaishtiroketganliginiqaytarsin. “d”harfining
// kattakichikliginiahamiyatiyo’q.
// Namuna:
// dlar("MyfriendDylangotdistractedinschool.") 4
// dlar("Debriswas scatteredallovertheyard.") 3
// dlar("Therodentshibernatedintheirden.") 3


function dlar(matn) {
    return (matn.match(/d/gi) || []).length;
}

console.log(dlar("MyfriendDylangotdistractedinschool."));
console.log(dlar("Debriswas scatteredallovertheyard."));
console.log(dlar("Therodentshibernatedintheirden."));


// ==========================================================================
// 90.Funksiyastringqabulqiladi.Vaharbelginiorasigabo’shjoy
// qo’yibqaytarsin.
// Namuna:
// boshJoy("space") "space"
// spaceMeOut("farout") "far out"
// boshJoy("elongatedmusk") "elongat ed mu
// sk"


function boshJoy(str) {
    return str.split("").join(" ");
}

console.log(boshJoy("space"));
console.log(boshJoy("farout"));
console.log(boshJoy("elongatedmusk"));


// ==========================================================================
// 91.Funksiya2tasonargumentqabulqiladi.Funksiyashunday
// qiymatqaytarsinki,ushbuqiymatanashuikkalasondankatta
// va2-chisongabo’linsin.
// Namuna:
// Namuna(17,8) 24
// Namuna(98,3) 99
// Namuna(14,11) 22

function namuna(son1, son2) {
    return Math.ceil((son1 + 1) / son2) * son2;
}

console.log(namuna(17, 8));
console.log(namuna(98, 3));
console.log(namuna(14, 11));


// ============================================================================
// 92.Agarmencafedan3takofeolsamyana1tatekingaqo’shib
// berishadi. Funksiyanechtakofeolsammeniqo’limda jami
// nechtakofebo’lishiniqaytarsin.
// Namuna:
// namuna(4) 5
// namuna(10) 13
// namuna(200) 266


function namuna(kofeSoni) {
    return kofeSoni + Math.floor(kofeSoni / 3);
}

console.log(namuna(4));
console.log(namuna(10));
console.log(namuna(200));


// ============================================================================
// 93.Funksiyagastringvasonberilsa,ushbustringningoxirigi
// belgisinifunksiyasonmartatakrorlabqaytaribbersin.
// Namuna:
// namuna("Hello",3) "Hellooo"
// namuna("hey",6) "heyyyyyy"
// namuna("excusemewhat?",5) "excuseme what?????"


function namuna(str, son) {
    return str.slice(0, -1) + str.slice(-1).repeat(son);
}

console.log(namuna("Hello", 3));
console.log(namuna("hey", 6));
console.log(namuna("excusemewhat?", 5));


// ============================================================================
// 94.Funksiyagasonlarmassiviberilsa,Anashumassivdagi5dan
// kattabo’lganelementlarniyig’indiisiniqaytarsin.
// Namuna:
// namuna([1,5,20,30,4,9,18]) 77
// namuna([1,2,3, 4]) 0
// namuna([10,12,28,47,55,100]) 252


function namuna(arr) {
    return arr
        .filter(son => son > 5)
        .reduce((yigindi, son) => yigindi + son, 0);
}

console.log(namuna([1, 5, 20, 30, 4, 9, 18]));
console.log(namuna([1, 2, 3, 4]));
console.log(namuna([10, 12, 28, 47, 55, 100]));


// ============================================================================
// 95.Funksiyagamassivberilsa,ushbufunksiyamassivelement
// larinibarchasiniyig’indisiniqaytarsin.
// Namuna:
// Namuna([2,7,4]) 13
// Namuna([45,3,0]) 48
// Namuna([-2,84,23]) 105


function namuna(arr) {
    return arr.reduce((yigindi, son) => yigindi + son, 0);
}

console.log(namuna([2, 7, 4]));
console.log(namuna([45, 3, 0]));
console.log(namuna([-2, 84, 23]));


// =============================================================================
// 96.Funksiyaga faylningmanzilikiritiladi. Funksiyaushbu
// ma’lumotdanfayliningnomiajratibbersin.
// Namuna:
// Namuna("C:/Projects/pil_tests/ascii/edabit.txt")
// "edabit.txt"
// Namuna("C:/Users/johnsmith/Music/Beethoven_5.mp3")
// "Beethoven_5.mp3"
// getFNamunailename("ffprobe.exe") "ffprobe.exe"


function faylNomi(manzil) {
    return manzil.split(/[\\/]/).pop();
}

console.log(faylNomi("C:/Projects/pil_tests/ascii/edabit.txt"));
console.log(faylNomi("C:/Users/johnsmith/Music/Beethoven_5.mp3"));
console.log(faylNomi("ffprobe.exe"));


// ===============================================================================
// 97.Dostonuyidanmasofalarbosibo’tadi.Uyidanyooldinga
// yokiorqaga.Bosibo’tilganmasoflarmassivifunksiyaberilsa,
// funksiyaDostonuyigaqaytishiuchunqanchamasofabosib
// o’tishiniaytsin.
// Namuna:
// Namuna([2,4,2,5]) 13
// Namuna([-1,-4,-3,-2]) 10
// Namuna([3,4,-5,-2]) 0


function namuna(masofalar) {
    const siljish = masofalar.reduce((jami, masofa) => jami + masofa, 0);
    return Math.abs(siljish);
}

console.log(namuna([2, 4, 2, 5]));
console.log(namuna([-1, -4, -3, -2]));
console.log(namuna([3, 4, -5, -2]));


// ==============================================================================
// 98.Funksiyauchburchakningtomonlariargumentqilibberiladi.
// Agarushbuberilgantomonlardanuchburchakyasabbo’lsa
// undafunksiyatrueqaytarsin,aksholdafalse.Uchburchakning
// qoida,istalgan2tatomoniningyig’igindisiuchunchitomondan
// kattabo’lsaginauchburchakhosilbo’ladi.
// Namuna:
// Namuna(2,3,4) true
// Namuna(3,4,5) true
// Namuna(4,3,8) false


function namuna(a, b, c) {
    return a > 0 && b > 0 && c > 0 &&
        a + b > c &&
        a + c > b &&
        b + c > a;
}

console.log(namuna(2, 3, 4));
console.log(namuna(3, 4, 5));
console.log(namuna(4, 3, 8));


// ===============================================================================
// 99.Funksiya 2 sonoralig’gini qabul qilsa, ushbu2ta son
// orasidagi sonlardan tuzilgan massivni ushbu funksiya
// qaytarsin.
// Namuna:
// Namuna(2,4) [3]
// Namuna(5,9) [6,7,8]
// Namuna(2,11) [3,4,5,6,7,8,9,10]


function namuna(son1, son2) {
    const natija = [];

    for (let son = son1 + 1; son < son2; son++) {
        natija.push(son);
    }

    return natija;
}

console.log(namuna(2, 4));
console.log(namuna(5, 9));
console.log(namuna(2, 11));


// ================================================================================
// 100.Quyidaginamunanikuzatganholdafunksiyayasang.
// Namuna:
// Namuna("div*2") "<div></div><div></div>"
// Namuna("p*1") "<p></p>"
// Namuna("li*3") "<li></li><li></li><li></li>"


function namuna(matn) {
    const [teg, miqdor] = matn.split("*");

    return `<${teg}></${teg}>`.repeat(Number(miqdor));
}

console.log(namuna("div*2"));
console.log(namuna("p*1"));
console.log(namuna("li*3"));


// =================================================================================
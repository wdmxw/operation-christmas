'use strict';
/* SPOILERS: the codes and the help cards. */
const CODES = { triangle: '968', circle: '796', moon: '427', square: '375', cross: '682', heart: '853', star: '318' };
const SHAPE_NAME = { triangle: () => t('Triangle', 'Trikampis'), circle: () => t('Circle', 'Skritulys'), moon: () => t('Moon', 'Mėnulis'), square: () => t('Square', 'Kvadratas'), cross: () => t('Cross', 'Kryžius'), heart: () => t('Heart', 'Širdis'), star: () => t('Star', 'Žvaigždė') };
const REWARD = { triangle: ['uv', 'b_triangle'], circle: ['b_circle'], moon: ['halfB', 'b_moon'], square: ['tongs', 'b_square'], cross: ['b_cross'], heart: ['b_heart'], star: [] };
const HELP = {
  triangle: () => [
    t('You need the plate on the locker, the note on the mirror, the sign above the sink, the glove box, and the numbered triangle tags around the room. Take the elves one at a time. What is each one already wearing, and are his hands clean?',
      'Reikia lentelės ant spintelės, raštelio ant veidrodžio, ženklo virš kriauklės, pirštinių dėžutės ir trikampių su skaičiais, kurie sukabinti po kambarį. Žiūrėk į elfus po vieną. Ką kiekvienas jau apsirengęs ir ar jo rankos švarios?'),
    t("The three notes tell you the order for getting ready. Each elf is missing exactly one next step, and the thing he needs has a number on its tag. It isn't always something to wear.",
      'Trys užrašai pasako, kokia tvarka ruošiamasi. Kiekvienam elfui trūksta lygiai vieno kito žingsnio, o ant to, ko jam reikia, yra skaičius. Tai nebūtinai drabužis.'),
    t('First elf: he only has shoe covers. The mask is tied over the cap, so the cap comes first: 9. Second elf: cap and mask, but dirty hands. Only washed hands may touch the gown and gloves, so he washes now: soap, 6. Third elf: clean hands. The gloves go over the cuffs of the gown, so the gown comes first: 8. The code is 968.',
      'Pirmas elfas: turi tik antbačius. Kaukė rišama ant kepuraitės, tad pirma – kepuraitė: 9. Antras elfas: su kepuraite ir kauke, bet rankos nešvarios. Chalatą ir pirštines galima liesti tik nuplautomis rankomis, tad dabar jis plaunasi: muilas, 6. Trečias elfas: rankos švarios. Pirštinės maunamos ant chalato rankogalių, tad pirma – chalatas: 8. Kodas – 968.')],
  circle: () => [
    t("You need the clipboard by the door, everything in Santa's locker (look inside the coat, the hat and the tin), the window, and the UV lamp from the triangle locker. Check every line of the list yourself.",
      'Reikia lapo prie durų, visko, kas yra Kalėdų Senelio spintelėje (pažiūrėk į paltą, kepurę ir dėžutę), lango ir UV lempos iš trikampio spintelės. Kiekvieną lapo eilutę patikrink savo akimis.'),
    t('Three lines are wrong. For one, read the lid. For another, read what the passport says about ink. For the third, someone is avoiding the light. Use only the corrected numbers, from top to bottom.',
      'Neteisingos trys eilutės. Dėl vienos perskaityk dangtelį. Dėl kitos – ką pase rašo apie rašalą. Dėl trečios – kažkas vengia šviesos. Naudok tik pataisytus skaičius, iš viršaus į apačią.'),
    t('Cookies: there were 12 and 5 are left, so he ate 7, not 5. Reindeer: there are 8 in the snow, and when you switch off the light, a ninth one with a red nose shows up under the tree: 9. Countries: 4 stamps, plus 2 under the UV lamp: 6. The buttons, mittens and candy canes are right. The code is 796.',
      'Sausainiai: buvo 12, liko 5, vadinasi, suvalgė 7, o ne 5. Elniai: sniege stovi 8, o išjungus šviesą po egle pasirodo devintas, raudona nosimi: 9. Šalys: 4 antspaudai ir dar 2 po UV lempa: 6. Sagos, kumštinės ir cukrinės lazdelės surašytos teisingai. Kodas – 796.')],
  moon: () => [
    t("You need the X-ray film on Santa's blanket (click Santa), the red developing tank, the light box, the clear sheet from the envelope with a moon, and the night log in the scrub room. Start by developing the film and hanging it up.",
      'Reikia rentgeno juostos ant Kalėdų Senelio antklodės (spustelėk Senelį), raudonos ryškinimo vonelės, negatoskopo, skaidrios plėvelės iš voko su mėnuliu ir naktinio žurnalo priešoperacinėje. Pradėk nuo juostos: išryškink ją ir pakabink.'),
    t('Lay the sheet over the film. Turn and flip it until its two moons fill the two empty moons on the film. Then look at the dots on each thing he swallowed. The night log gives the order. Cookies do not count.',
      'Uždėk plėvelę ant juostos. Suk ir versk ją, kol du plėvelės mėnuliai užpildys du tuščius mėnulius juostoje. Tada žiūrėk, kiek taškų ant kiekvieno praryto daikto. Tvarką pasako naktinis žurnalas. Sausainiai nesiskaito.'),
    t("Flip the sheet once and turn it once, so that both moons match. The log says: first the jingling (the bell, 4 dots), then the peppermint (the candy cane, 2 dots), then the sleigh that won't start (the key, 7 dots). The gingerbread man does not count. The code is 427.",
      'Plėvelę vieną kartą apversk ir vieną kartą pasuk, kad sutaptų abu mėnuliai. Žurnale parašyta: pirma skambėjo (varpelis, 4 taškai), tada kvepėjo mėtomis (cukrinė lazdelė, 2 taškai), tada nebeužsivedė rogės (raktas, 7 taškai). Meduolis nesiskaito. Kodas – 427.')],
  square: () => [
    t('You need the cloth with the square, the poster with the squares, and the instrument tray. One instrument is missing from the tray. Look up.',
      'Reikia audeklo su kvadratu, plakato su kvadratais ir instrumentų padėklo. Vieno instrumento padėkle trūksta. Pažvelk aukštyn.'),
    t('Fold the corners in the order shown on the poster, and three pictures appear. Count those three instruments on the tray, going from left to right on the cloth. Put the missing one back first, and look under the gauze.',
      'Užlenk kampus tokia tvarka, kokia parodyta plakate, ir atsiras trys paveikslėliai. Suskaičiuok tuos tris instrumentus padėkle, ta tvarka, kuria jie ant audeklo iš kairės į dešinę. Pirma grąžink trūkstamą instrumentą ir pažiūrėk po marle.'),
    t('Fold bottom, left, right, top. You get scissors, tweezers, hammer. Take the scissors down from the lights on the big lamp and put them on the tray: 3 scissors. There are more tweezers under the gauze: 7 tweezers. And 5 hammers. The code is 375.',
      'Lenk apačią, kairę, dešinę, viršų. Atsiras žirklės, pincetas, plaktukas. Nuimk žirkles nuo lempučių ant didžiosios lempos ir padėk į padėklą: 3 žirklės. Po marle yra dar pincetų: 7 pincetai. Ir 5 plaktukai. Kodas – 375.')],
  cross: () => [
    t('You need the machine with the three dials and both halves of a paper strip. One half sticks out of the printer beside the heart monitor. The other is in the cabinet with the moon lock. Put both in the paper holder under the screen.',
      'Reikia aparato su trimis ratukais ir abiejų popieriaus juostelės pusių. Viena kyšo iš spausdintuvo prie širdies monitoriaus. Kita – spintelėje su mėnulio spyna. Abi įdėk į laikiklį po ekranu.'),
    t('Each dial changes one thing: how many heartbeats there are, how tall they are, and how many small waves follow. Turn them until the screen looks exactly like the whole strip. Then read the dials from left to right.',
      'Kiekvienas ratukas keičia vieną dalyką: kiek yra dūžių, kokie jie aukšti ir kiek mažų bangelių eina po jų. Suk, kol ekrane bus lygiai tas pats, kas ant visos juostelės. Tada perskaityk ratukus iš kairės į dešinę.'),
    t('The whole strip has 4 heartbeats, so the left dial goes to 6 (it works backwards). The peaks are 9 squares tall, so the middle dial goes to 8. There are 2 small waves after each beat, so the right dial goes to 2. The code is 682.',
      'Visoje juostelėje – 4 dūžiai, tad kairįjį ratuką suk ties 6 (jis veikia atvirkščiai). Dūžiai – 9 langelių aukščio, tad vidurinįjį suk ties 8. Po kiekvieno dūžio – 2 mažos bangelės, tad dešinįjį suk ties 2. Kodas – 682.')],
  heart: () => [
    t('You need Santa, who mumbles three things (listen to all of them), and the four photos. Two hang in the recovery room, one in the operating room and one in the scrub room. You can walk back.',
      'Reikia Kalėdų Senelio, kuris sumurma tris dalykus (išklausyk visus), ir keturių nuotraukų. Dvi kabo pabudimo palatoje, viena operacinėje ir viena priešoperacinėje. Grįžti galima.'),
    t('Each thing he mumbles describes one of the photos. Find the three photos, in the order he mentions them, and turn the frames over.',
      'Kiekvienas sumurmėtas dalykas apibūdina vieną nuotrauką. Surask tas tris nuotraukas ta tvarka, kuria jis jas mini, ir apversk rėmelius.'),
    t('The candy cane as tall as a house is the lighthouse, with the kiss in the rain: 8 hearts. Both arms in the air in the mountains: 5 hearts. The two people in black: 3 hearts. The code is 853.',
      'Cukrinė lazdelė, aukšta kaip namas, – tai švyturys, prie kurio bučiuojasi lietuje: 8 širdelės. Abi rankos iškeltos kalnuose: 5 širdelės. Du žmonės juodais drabužiais: 3 širdelės. Kodas – 853.')],
  star: () => [
    t('You need the key (for the small steel door), the page from the sleigh manual, the six baubles from the locks, the tree and the UV lamp. Click a bauble in your bag twice to see where it came from.',
      'Reikia rakto (plieninėms durelėms), rogių instrukcijos lapo, šešių žaisliukų iš spynų, eglės ir UV lempos. Spustelėk žaisliuką krepšyje du kartus ir pamatysi, iš kur jis.'),
    t('Hang the baubles so that all four rules are true. Start with the memories, then the two that hang next to each other. Then point the UV lamp at the baubles the golden ribbon touches, starting from the star.',
      'Sukabink žaisliukus taip, kad galiotų visos keturios taisyklės. Pradėk nuo prisiminimų, tada pakabink tuos du, kurie kabo greta. Tada UV lempa pašviesk į žaisliukus, kuriuos liečia auksinis kaspinas (pradėk nuo žvaigždės).'),
    t('Bottom middle: heart. Middle row: moon on the left, square on the right. Top: cross. Bottom left: circle. Bottom right: triangle. The ribbon passes the cross (3), the square (1) and the circle (8). The code is 318.',
      'Apačios viduryje – širdis. Vidurinėje eilėje – mėnulis kairėje, kvadratas dešinėje. Viršuje – kryžius. Apačioje kairėje – skritulys. Apačioje dešinėje – trikampis. Kaspinas eina pro kryžių (3), kvadratą (1) ir skritulį (8). Kodas – 318.')],
};
const goal = () => {
  if (S.finished) return t('All done. Merry Christmas.', 'Viskas. Gražių švenčių.');
  if (!solved('triangle')) return t('Get ready for the operation. Start with the triangle locker.', 'Pasiruošk operacijai. Pradėk nuo spintelės su trikampiu.');
  if (!solved('circle')) return t('Correct the safety checklist to open the door to the operating room.', 'Ištaisyk patikros lapą, kad atsidarytų operacinės durys.');
  if (!solved('moon') || !solved('square') || !solved('cross')) return t('Prepare the patient: open the moon, square and cross locks.', 'Paruošk pacientą: atrakink mėnulio, kvadrato ir kryžiaus spynas.');
  if (S.opStage < 3) return t('Everything is ready. Operate on Santa.', 'Viskas paruošta. Operuok Kalėdų Senelį.');
  if (!solved('heart')) return t('Santa is waking up in the recovery room. Open the cabinet with the heart.', 'Kalėdų Senelis bunda pabudimo palatoje. Atrakink staliuką su širdimi.');
  return t('Decorate the tree and open the star lock to get to the sleigh.', 'Papuošk eglę ir atrakink žvaigždės spyną, kad patektum prie rogių.');
};
const WRONG_CODE = () => [t('No.', 'Ne.'), t('Wrong, but done with confidence.', 'Neteisingai, bet užtikrintai.'), t('The lock disagrees.', 'Spyna nesutinka.'), t('Interesting. Incorrect, but interesting.', 'Įdomu. Neteisingai, bet įdomu.'), t('Is that a guess? We try not to guess here.', 'Čia spėjimas? Mes čia stengiamės nespėlioti.'), t('Nothing happened. That usually means no.', 'Nieko neįvyko. Paprastai tai reiškia „ne“.'), t("No. I'll pretend I didn't see that.", 'Ne. Apsimesiu, kad nemačiau.')];

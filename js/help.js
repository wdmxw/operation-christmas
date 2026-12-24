'use strict';
/* SPOILERS: the codes and the help cards. */
const CODES = { triangle: '968', circle: '796', moon: '427', square: '375', cross: '682', heart: '853', star: '318' };
const SHAPE_NAME = { triangle: () => 'Triangle', circle: () => 'Circle', moon: () => 'Moon', square: () => 'Square', cross: () => 'Cross', heart: () => 'Heart', star: () => 'Star' };
const REWARD = { triangle: ['uv', 'b_triangle'], circle: ['b_circle'], moon: ['halfB', 'b_moon'], square: ['tongs', 'b_square'], cross: ['b_cross'], heart: ['b_heart'], star: [] };
const HELP = {
  triangle: () => [
    'You need the plate on the locker, the note on the mirror, the sign above the sink, the glove box, and the numbered triangle tags around the room. Take the elves one at a time. What is each one already wearing, and are his hands clean?',
    "The three notes tell you the order for getting ready. Each elf is missing exactly one next step, and the thing he needs has a number on its tag. It isn't always something to wear.",
    'First elf: he only has shoe covers. The mask is tied over the cap, so the cap comes first: 9. Second elf: cap and mask, but dirty hands. Only washed hands may touch the gown and gloves, so he washes now: soap, 6. Third elf: clean hands. The gloves go over the cuffs of the gown, so the gown comes first: 8. The code is 968.'],
  circle: () => [
    "You need the clipboard by the door, everything in Santa's locker (look inside the coat, the hat and the tin), the window, and the UV lamp from the triangle locker. Check every line of the list yourself.",
    'Three lines are wrong. For one, read the lid. For another, read what the passport says about ink. For the third, someone is avoiding the light. Use only the corrected numbers, from top to bottom.',
    'Cookies: there were 12 and 5 are left, so he ate 7, not 5. Reindeer: there are 8 in the snow, and when you switch off the light, a ninth one with a red nose shows up under the tree: 9. Countries: 4 stamps, plus 2 under the UV lamp: 6. The buttons, mittens and candy canes are right. The code is 796.'],
  moon: () => [
    "You need the X-ray film on Santa's blanket (click Santa), the red developing tank, the light box, the clear sheet from the envelope with a moon, and the night log in the scrub room. Start by developing the film and hanging it up.",
    'Lay the sheet over the film. Turn and flip it until its two moons fill the two empty moons on the film. Then look at the dots on each thing he swallowed. The night log gives the order. Cookies do not count.',
    "Flip the sheet once and turn it once, so that both moons match. The log says: first the jingling (the bell, 4 dots), then the peppermint (the candy cane, 2 dots), then the sleigh that won't start (the key, 7 dots). The gingerbread man does not count. The code is 427."],
  square: () => [
    'You need the cloth with the square, the poster with the squares, and the instrument tray. One instrument is missing from the tray. Look up.',
    'Fold the corners in the order shown on the poster, and three pictures appear. Count those three instruments on the tray, going from left to right on the cloth. Put the missing one back first, and look under the gauze.',
    'Fold bottom, left, right, top. You get scissors, tweezers, hammer. Take the scissors down from the lights on the big lamp and put them on the tray: 3 scissors. There are more tweezers under the gauze: 7 tweezers. And 5 hammers. The code is 375.'],
  cross: () => [
    'You need the machine with the three dials and both halves of a paper strip. One half sticks out of the printer beside the heart monitor. The other is in the cabinet with the moon lock. Put both in the paper holder under the screen.',
    'Each dial changes one thing: how many heartbeats there are, how tall they are, and how many small waves follow. Turn them until the screen looks exactly like the whole strip. Then read the dials from left to right.',
    'The whole strip has 4 heartbeats, so the left dial goes to 6 (it works backwards). The peaks are 9 squares tall, so the middle dial goes to 8. There are 2 small waves after each beat, so the right dial goes to 2. The code is 682.'],
  heart: () => [
    'You need Santa, who mumbles three things (listen to all of them), and the four photos on the wall.',
    'Each thing he mumbles describes one of the photos. Find the three photos, in the order he mentions them, and turn the frames over.',
    'The candy cane as tall as a house is the lighthouse, with the kiss in the rain: 8 hearts. Both arms in the air in the mountains: 5 hearts. The two people in black: 3 hearts. The code is 853.'],
  star: () => [
    'You need the key (for the small steel door), the page from the sleigh manual, the six baubles from the locks, the tree and the UV lamp. Click a bauble in your bag twice to see where it came from.',
    'Hang the baubles so that all four rules are true. Start with the memories, then the two that hang next to each other. Then point the UV lamp at the baubles the golden ribbon touches, starting from the star.',
    'Bottom middle: heart. Middle row: moon on the left, square on the right. Top: cross. Bottom left: circle. Bottom right: triangle. The ribbon passes the cross (3), the square (1) and the circle (8). The code is 318.'],
};
const goal = () => {
  if (S.finished) return 'All done. Merry Christmas.';
  if (!solved('triangle')) return 'Get ready for the operation. Start with the triangle locker.';
  if (!solved('circle')) return 'Correct the safety checklist to open the door to the operating room.';
  if (!solved('moon') || !solved('square') || !solved('cross')) return 'Prepare the patient: open the moon, square and cross locks.';
  if (S.opStage < 3) return 'Everything is ready. Operate on Santa.';
  if (!solved('heart')) return 'Santa is waking up in the recovery room. Open the cabinet with the heart.';
  return 'Decorate the tree and open the star lock to get to the sleigh.';
};
const WRONG_CODE = () => ['No.', 'Wrong, but done with confidence.', 'The lock disagrees.', 'Interesting. Incorrect, but interesting.', 'Is that a guess? We try not to guess here.', 'Nothing happened. That usually means no.', "No. I'll pretend I didn't see that."];

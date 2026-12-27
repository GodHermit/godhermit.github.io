/** An Enigma I with rotors I, II and III, reflector B and no plugboard. */
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SIZE = ALPHABET.length;
const REFLECTOR = 'YRUHQSLDPXNGOKMIEBFZCWVJAT';

/** Left to right, as the windows show them. */
const ROTORS = [
  { wiring: 'EKMFLGDQVZNTOWYHXUSPAIBRCJ', notch: 'Q' },
  { wiring: 'AJDKSIRUXBLHWTMCQGZNPYFVOE', notch: 'E' },
  { wiring: 'BDFHJLCPRTXVZNYEIWGAKMUSQO', notch: 'V' },
];

const at = (value: number) => (value + SIZE) % SIZE;

/** Only the 26 letters on the keyboard; the machine has no other keys. */
export const toKeys = (text: string) =>
  text
    .normalize('NFD')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');

export function encipher(keys: string) {
  const turn = [0, 0, 0];
  const onNotch = (i: number) => ALPHABET[turn[i]] === ROTORS[i].notch;

  let text = '';
  for (const key of keys) {
    // The middle rotor steps twice in a row when it sits on its own notch.
    const middle = onNotch(1);
    if (middle) turn[0] = at(turn[0] + 1);
    if (middle || onNotch(2)) turn[1] = at(turn[1] + 1);
    turn[2] = at(turn[2] + 1);

    let signal = ALPHABET.indexOf(key);
    for (let i = 2; i >= 0; i--) {
      const contact = ROTORS[i].wiring[at(signal + turn[i])];
      signal = at(ALPHABET.indexOf(contact) - turn[i]);
    }
    signal = ALPHABET.indexOf(REFLECTOR[signal]);
    for (let i = 0; i <= 2; i++) {
      const contact = ALPHABET[at(signal + turn[i])];
      signal = at(ROTORS[i].wiring.indexOf(contact) - turn[i]);
    }
    text += ALPHABET[signal];
  }

  return { text, windows: turn.map(position => ALPHABET[position]) };
}

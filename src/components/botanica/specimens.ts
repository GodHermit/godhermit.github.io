import type { StaticImageData } from 'next/image';
import branchHanging420 from '@/assets/botanica/branch-hanging-420.webp';
import branchHanging640 from '@/assets/botanica/branch-hanging-640.webp';
import branchHanging928 from '@/assets/botanica/branch-hanging-928.webp';
import leaf from '@/assets/botanica/leaf-360.webp';
import petalCurled from '@/assets/botanica/petal-curled-420.webp';
import petalFalling from '@/assets/botanica/petal-falling-480.webp';
import petalOpen from '@/assets/botanica/petal-open-420.webp';
import roseCrimson640 from '@/assets/botanica/rose-crimson-640.webp';
import roseCrimson960 from '@/assets/botanica/rose-crimson-960.webp';
import roseCrimson1287 from '@/assets/botanica/rose-crimson-1287.webp';
import roseHeart640 from '@/assets/botanica/rose-heart-640.webp';
import roseHeart960 from '@/assets/botanica/rose-heart-960.webp';
import roseHeart1287 from '@/assets/botanica/rose-heart-1287.webp';
import roseProfile480 from '@/assets/botanica/rose-profile-480.webp';
import roseProfile800 from '@/assets/botanica/rose-profile-800.webp';
import roseProfile1109 from '@/assets/botanica/rose-profile-1109.webp';
import roseRooted480 from '@/assets/botanica/rose-rooted-480.webp';
import roseRooted800 from '@/assets/botanica/rose-rooted-800.webp';
import roseRooted1109 from '@/assets/botanica/rose-rooted-1109.webp';
import roseVelvet420 from '@/assets/botanica/rose-velvet-420.webp';
import roseVelvet600 from '@/assets/botanica/rose-velvet-600.webp';
import roseVelvet783 from '@/assets/botanica/rose-velvet-783.webp';

export interface Entry {
  /** Smallest rendition first. */
  renditions: StaticImageData[];
  /**
   * How it comes into the light: up from the foot of its stem, out from the heart of
   * the flower, or all at once. Without it, it is there from the start.
   */
  enters?: 'foot' | 'heart' | 'whole';
}

/** Every painted cut-out in the library. */
export const specimens = {
  'rose-velvet': {
    renditions: [roseVelvet420, roseVelvet600, roseVelvet783],
    enters: 'foot',
  },
  'rose-heart': {
    renditions: [roseHeart640, roseHeart960, roseHeart1287],
    enters: 'heart',
  },
  // The same flower, line for line, in the red it is made of.
  'rose-crimson': {
    renditions: [roseCrimson640, roseCrimson960, roseCrimson1287],
  },
  'rose-profile': {
    renditions: [roseProfile480, roseProfile800, roseProfile1109],
    enters: 'foot',
  },
  // The same again with its stem drawn out into a line, which goes on in the page.
  'rose-rooted': {
    renditions: [roseRooted480, roseRooted800, roseRooted1109],
    enters: 'heart',
  },
  'branch-hanging': {
    renditions: [branchHanging420, branchHanging640, branchHanging928],
    enters: 'whole',
  },
  leaf: { renditions: [leaf], enters: 'whole' },
  'petal-open': { renditions: [petalOpen], enters: 'whole' },
  'petal-curled': { renditions: [petalCurled], enters: 'whole' },
  'petal-falling': { renditions: [petalFalling], enters: 'whole' },
} satisfies Record<string, Entry>;

export type SpecimenName = keyof typeof specimens;

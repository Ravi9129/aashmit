import { ArtworkKind } from '@shared/models/product.model';

/**
 * Fill tones: base and trim use the product colours; shade, deep and light sit on top.
 * Stroke tones: line and band use the base colour; seam, detail and beads are decoration.
 */
export type ShapeTone =
  'base' | 'trim' | 'shade' | 'deep' | 'light' | 'line' | 'band' | 'seam' | 'detail' | 'beads';

export interface ArtworkShape {
  tone: ShapeTone;
  path: string;
  /** Also draw the shape flipped left to right. */
  mirror?: boolean;
}

const SLEEVE: ArtworkShape = {
  tone: 'base',
  path: 'M68 52C48 57 40 70 36 92L22 168C21 174 24 177 30 178L46 181C51 182 53 179 54 174L70 104Z',
  mirror: true,
};
const SLEEVE_SHADE: ArtworkShape = {
  tone: 'shade',
  path: 'M59 92 70 104 54 174C53 179 51 182 46 181L42 180Z',
  mirror: true,
};
const CUFF: ArtworkShape = {
  tone: 'shade',
  path: 'M24 158 57 164 54 174C53 179 51 182 46 181L30 178C24 177 21 174 22 168Z',
  mirror: true,
};
const TORSO: ArtworkShape = {
  tone: 'base',
  path: 'M68 52C82 60 118 60 132 52L144 74 143 190C143 195 140 197 135 197H65C60 197 57 195 57 190L56 74Z',
};
const TORSO_SHADE: ArtworkShape = {
  tone: 'shade',
  path: 'M126 60 132 52 144 74 143 190C143 195 140 197 135 197H122C130 150 130 100 126 60Z',
};
const HEM: ArtworkShape = {
  tone: 'shade',
  path: 'M57 184H143V190C143 195 140 197 135 197H65C60 197 57 195 57 190Z',
};
const TROUSER_LEG: ArtworkShape = {
  tone: 'base',
  path: 'M64 26H100V80L94 198C94 202 92 204 88 204H68C64 204 62 202 62 198L54 74Z',
  mirror: true,
};
const TROUSER_SHADE: ArtworkShape = {
  tone: 'shade',
  path: 'M100 46V80L94 198C94 202 92 204 88 204H82C88 150 90 90 100 46Z',
  mirror: true,
};

export const ARTWORK_SHAPES: Record<ArtworkKind, ArtworkShape[]> = {
  hoodie: [
    SLEEVE,
    SLEEVE_SHADE,
    CUFF,
    { tone: 'base', path: 'M66 58C60 30 78 12 100 12S140 30 134 58C122 74 78 74 66 58Z' },
    TORSO,
    TORSO_SHADE,
    HEM,
    {
      tone: 'base',
      path: 'M64 56C62 40 70 26 78 24L100 70 122 24C130 26 138 40 136 56 126 74 112 78 100 78S74 74 64 56Z',
    },
    {
      tone: 'deep',
      path: 'M78 52C74 32 86 22 100 22S126 32 122 52C116 64 108 70 100 72 92 70 84 64 78 52Z',
    },
    { tone: 'shade', path: 'M74 134H126L138 166V178H62V166Z' },
    { tone: 'seam', path: 'M74 134 62 166M126 134 138 166M74 134H126' },
    { tone: 'detail', path: 'M91 72 89 104M109 72 111 100' },
  ],
  sweatshirt: [
    SLEEVE,
    SLEEVE_SHADE,
    CUFF,
    TORSO,
    TORSO_SHADE,
    HEM,
    { tone: 'deep', path: 'M80 50C86 44 114 44 120 50 116 64 84 64 80 50Z' },
    { tone: 'seam', path: 'M74 54C80 76 120 76 126 54M100 71 95 82H105Z' },
    { tone: 'trim', path: 'M82 100H118V105H82ZM82 110H118V115H82ZM82 120H118V125H82Z' },
  ],
  jacket: [
    SLEEVE,
    SLEEVE_SHADE,
    CUFF,
    { tone: 'trim', path: 'M80 50C88 42 112 42 120 50L112 190H88Z' },
    { tone: 'base', path: 'M68 52 82 48 96 84V197H65C60 197 57 195 57 190L56 74Z', mirror: true },
    {
      tone: 'shade',
      path: 'M118 48 132 52 144 74 143 190C143 195 140 197 135 197H122C130 150 128 90 118 48Z',
    },
    { tone: 'base', path: 'M74 50 84 38 98 66 88 84Z', mirror: true },
    { tone: 'shade', path: 'M74 50 84 38 98 66 88 84Z', mirror: true },
    { tone: 'shade', path: 'M66 104H86V122L76 128 66 122Z', mirror: true },
    { tone: 'seam', path: 'M96 84V197M66 110H86M64 150 82 174', mirror: true },
    HEM,
  ],
  shirt: [
    SLEEVE,
    SLEEVE_SHADE,
    CUFF,
    {
      tone: 'base',
      path: 'M68 52C82 60 118 60 132 52L144 74 142 184C130 200 116 194 100 194S70 200 58 184L56 74Z',
    },
    {
      tone: 'shade',
      path: 'M126 60 132 52 144 74 142 184C136 192 130 195 122 196 130 150 130 100 126 60Z',
    },
    { tone: 'deep', path: 'M84 46H116L100 66Z' },
    { tone: 'base', path: 'M82 38 100 62 88 78 74 50Z', mirror: true },
    { tone: 'light', path: 'M82 38 100 62 88 78 74 50Z', mirror: true },
    { tone: 'seam', path: 'M95 68V194M105 68V194M112 96H130V116L121 121 112 116Z' },
    {
      tone: 'trim',
      path: 'M98 84H102V88H98ZM98 108H102V112H98ZM98 132H102V136H98ZM98 156H102V160H98ZM98 178H102V182H98Z',
    },
  ],
  't-shirt': [
    {
      tone: 'base',
      path: 'M68 46C52 52 42 62 32 84L22 106C20 110 22 113 26 114L48 122C52 123 54 122 55 118L66 90Z',
      mirror: true,
    },
    { tone: 'shade', path: 'M58 84 66 90 55 118C54 122 52 123 48 122L44 120Z', mirror: true },
    {
      tone: 'base',
      path: 'M68 46C82 56 118 56 132 46L146 74 144 194C144 198 142 200 138 200H62C58 200 56 198 56 194L54 74Z',
    },
    {
      tone: 'shade',
      path: 'M126 54 132 46 146 74 144 194C144 198 142 200 138 200H124C132 150 132 100 126 54Z',
    },
    { tone: 'deep', path: 'M80 47C88 42 112 42 120 47 116 62 84 62 80 47Z' },
    { tone: 'seam', path: 'M75 50C80 74 120 74 125 50M57 192H143M24 108 53 118M176 108 147 118' },
    { tone: 'trim', path: 'M100 92 112 116H104L100 107 96 116H88Z' },
  ],
  joggers: [
    TROUSER_LEG,
    TROUSER_SHADE,
    { tone: 'shade', path: 'M64 26H136L138 40H62Z' },
    {
      tone: 'shade',
      path: 'M61 188H94.5L94 198C94 202 92 204 88 204H68C64 204 62 202 62 198Z',
      mirror: true,
    },
    { tone: 'seam', path: 'M62 40H100M58 52C66 62 68 72 66 84M61 188H94', mirror: true },
    { tone: 'detail', path: 'M96 38C92 50 92 56 94 66M104 38C108 50 108 54 106 62' },
  ],
  chinos: [
    TROUSER_LEG,
    TROUSER_SHADE,
    { tone: 'shade', path: 'M64 26H136L137 36H63Z' },
    { tone: 'seam', path: 'M63 36H100M58 60 76 38M76 60C74 110 76 160 78 202', mirror: true },
    { tone: 'seam', path: 'M100 36V80M106 38C108 56 106 66 100 72' },
    { tone: 'trim', path: 'M98 29H102V33H98ZM72 24H75V38H72ZM125 24H128V38H125Z' },
  ],
  'co-ord': [
    {
      tone: 'base',
      path: 'M72 104H100V140L96 204C96 207 94 208 91 208H74C71 208 69 207 69 204L65 130Z',
      mirror: true,
    },
    {
      tone: 'shade',
      path: 'M100 116V140L96 204C96 207 94 208 91 208H86C90 170 92 140 100 116Z',
      mirror: true,
    },
    {
      tone: 'base',
      path: 'M74 26C58 31 50 40 44 58L36 80C35 84 36 86 40 87L56 92C60 93 61 92 62 88L74 62Z',
      mirror: true,
    },
    {
      tone: 'base',
      path: 'M74 26C86 32 114 32 126 26L136 48 135 114C135 118 133 119 130 119H70C67 119 65 118 65 114L64 48Z',
    },
    {
      tone: 'shade',
      path: 'M122 30 126 26 136 48 135 114C135 118 133 119 130 119H120C126 90 126 60 122 30ZM65 108H135V114C135 118 133 119 130 119H70C67 119 65 118 65 114Z',
    },
    { tone: 'deep', path: 'M84 27C90 23 110 23 116 27L100 50Z' },
    { tone: 'light', path: 'M86 18 100 46 90 58 77 27Z', mirror: true },
    { tone: 'seam', path: 'M100 50V108M100 119V140' },
    { tone: 'trim', path: 'M98.5 62H101.5V65H98.5ZM98.5 78H101.5V81H98.5ZM98.5 94H101.5V97H98.5Z' },
  ],
  necklace: [
    { tone: 'line', path: 'M46 24C46 104 72 140 100 148 128 140 154 104 154 24' },
    { tone: 'beads', path: 'M58 24C58 92 78 122 100 130 122 122 142 92 142 24' },
    { tone: 'base', path: 'M100 140 124 164 100 206 76 164Z' },
    { tone: 'trim', path: 'M100 150 115 165 100 192 85 165Z' },
    { tone: 'light', path: 'M100 150 115 165H100Z' },
    { tone: 'base', path: 'M70 128 80 138 72 156 60 144Z', mirror: true },
    { tone: 'trim', path: 'M70 135 75 140 71 149 65 143Z', mirror: true },
  ],
  earrings: [
    { tone: 'line', path: 'M62 48C62 30 48 26 46 40', mirror: true },
    { tone: 'base', path: 'M62 46A14 14 0 1 1 62 74 14 14 0 1 1 62 46Z', mirror: true },
    { tone: 'trim', path: 'M62 53A7 7 0 1 1 62 67 7 7 0 1 1 62 53Z', mirror: true },
    { tone: 'line', path: 'M46 150V170M62 156V180M78 150V170', mirror: true },
    {
      tone: 'base',
      path: 'M62 78C68 98 86 110 86 132A24 24 0 0 1 38 132C38 110 56 98 62 78Z',
      mirror: true,
    },
    {
      tone: 'trim',
      path: 'M62 98C66 110 76 118 76 132A14 14 0 0 1 48 132C48 118 58 110 62 98Z',
      mirror: true,
    },
    { tone: 'light', path: 'M58 114C54 120 52 126 52 132A10 10 0 0 0 56 140Z', mirror: true },
    {
      tone: 'base',
      path: 'M46 168A5 5 0 1 1 46 178 5 5 0 1 1 46 168ZM62 178A6 6 0 1 1 62 190 6 6 0 1 1 62 178ZM78 168A5 5 0 1 1 78 178 5 5 0 1 1 78 168Z',
      mirror: true,
    },
  ],
  ring: [
    { tone: 'band', path: 'M100 88A50 50 0 1 1 100 188 50 50 0 1 1 100 88Z' },
    { tone: 'seam', path: 'M100 93A45 45 0 1 1 100 183 45 45 0 1 1 100 93Z' },
    { tone: 'base', path: 'M70 74 82 98H118L130 74 118 84 100 88 82 84Z' },
    { tone: 'trim', path: 'M76 34H124L140 54 100 96 60 54Z' },
    { tone: 'light', path: 'M76 34 84 54H60ZM100 34 116 54H84Z' },
    { tone: 'shade', path: 'M116 54H140L100 96ZM124 34 140 54H116Z' },
  ],
  bangles: [
    { tone: 'band', path: 'M86 34A52 60 0 1 1 86 154 52 60 0 1 1 86 34Z' },
    { tone: 'beads', path: 'M86 34A52 60 0 1 1 86 154 52 60 0 1 1 86 34Z' },
    { tone: 'band', path: 'M116 70A52 60 0 1 1 116 190 52 60 0 1 1 116 70Z' },
    { tone: 'beads', path: 'M116 70A52 60 0 1 1 116 190 52 60 0 1 1 116 70Z' },
  ],
  // For any product without its own drawing.
  parcel: [
    { tone: 'base', path: 'M34 78 100 48 166 78V156L100 188 34 156Z' },
    { tone: 'light', path: 'M34 78 100 48 166 78 100 110Z' },
    { tone: 'shade', path: 'M100 110 166 78V156L100 188Z' },
    { tone: 'trim', path: 'M60 66 74 60 140 91V118L126 125V97Z' },
    { tone: 'seam', path: 'M34 78 100 110 166 78M100 110V188' },
  ],
};

/** Drawn as shiny metal. Everything else looks like cloth. */
export const METAL_KINDS: readonly ArtworkKind[] = ['necklace', 'earrings', 'ring', 'bangles'];

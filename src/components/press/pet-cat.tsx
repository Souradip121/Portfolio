"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// Petting, ported from ScrollCat's src/lib/pet.ts and src/components/Sprite.tsx:
// the first tap mews, quick taps after it chatter (never the same sound twice
// running), and from the fourth in a row a long purr that isn't restarted while
// it plays. Every tap blinks; three or more in a row hold the happy face.
// The two frames are swapped, not stacked: both multiply onto the paper, so the
// open eyes would show through an overlay.

type Sound =
  | "mew"
  | "chirp"
  | "mewSoft"
  | "trill"
  | "chirrup"
  | "mrrp"
  | "meowHappy"
  | "purrLong";

// Volumes from the app's sfx.ts.
const VOLUME: Record<Sound, number> = {
  mew: 0.8,
  chirp: 0.7,
  mewSoft: 0.7,
  trill: 0.7,
  chirrup: 0.75,
  mrrp: 0.75,
  meowHappy: 0.85,
  purrLong: 0.85,
};
const CHATTER: Sound[] = ["chirp", "mewSoft", "trill", "chirrup", "mrrp", "meowHappy", "mew"];
const GAP_MS = 1500;
const PURR_MS = 2700;
const PURR_AFTER = 4;
const HAPPY_AFTER = 3;
const HAPPY_MS = 2800;
const BLINK_MS = 140;

let ctx: AudioContext | null = null;
const buffers = new Map<Sound, Promise<AudioBuffer | null>>();

function audio() {
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  return ctx;
}

function load(s: Sound) {
  const c = audio();
  if (!c) return Promise.resolve(null);
  let p = buffers.get(s);
  if (!p) {
    p = fetch(`/sfx/${s}.mp3`)
      .then((r) => r.arrayBuffer())
      .then((b) => c.decodeAudioData(b))
      .catch(() => null);
    buffers.set(s, p);
  }
  return p;
}

function preloadAll() {
  (Object.keys(VOLUME) as Sound[]).forEach(load);
}

async function play(s: Sound) {
  const c = audio();
  if (!c) return;
  if (c.state === "suspended") await c.resume().catch(() => {});
  const buf = await load(s);
  if (!buf) return;
  const src = c.createBufferSource();
  const gain = c.createGain();
  gain.gain.value = VOLUME[s];
  src.buffer = buf;
  src.connect(gain).connect(c.destination);
  src.start();
}

export function PetCat() {
  const [closed, setClosed] = useState(false);
  const [happy, setHappy] = useState(false);
  const body = useRef<HTMLSpanElement>(null);
  const st = useRef({ lastAt: 0, streak: 0, purrUntil: 0, last: null as Sound | null });
  const happyTimer = useRef<ReturnType<typeof setTimeout>>();
  const blinkTimer = useRef<ReturnType<typeof setTimeout>>();

  // Idle blinking, like the app: every 2.2–4.4 s, sometimes a double blink.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const close = (then: () => void) => {
      setClosed(true);
      t = setTimeout(() => {
        setClosed(false);
        then();
      }, 120);
    };
    const wait = () => {
      t = setTimeout(
        () => close(() => (Math.random() < 0.25 ? (t = setTimeout(() => close(wait), 170)) : wait())),
        2200 + Math.random() * 2200
      );
    };
    wait();
    return () => clearTimeout(t);
  }, []);

  useEffect(
    () => () => {
      clearTimeout(happyTimer.current);
      clearTimeout(blinkTimer.current);
    },
    []
  );

  const pet = useCallback(() => {
    const s = st.current;
    const now = Date.now();
    s.streak = now - s.lastAt < GAP_MS ? s.streak + 1 : 1;
    s.lastAt = now;

    // Haptic tick where the browser allows it (Android).
    navigator.vibrate?.(10);

    let sound: Sound | null;
    if (s.streak === 1) sound = "mew";
    else if (s.streak >= PURR_AFTER) {
      sound = now >= s.purrUntil ? "purrLong" : null;
      if (sound) s.purrUntil = now + PURR_MS;
    } else {
      const choices = CHATTER.filter((c) => c !== s.last);
      sound = choices[Math.floor(Math.random() * choices.length)];
    }
    if (sound) {
      s.last = sound;
      play(sound);
    }

    // Restart the squash without remounting the images.
    const el = body.current;
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.animation = "none";
      void el.offsetHeight;
      el.style.animation = "pet-squash 320ms ease-out";
    }
    setClosed(true);
    clearTimeout(blinkTimer.current);
    blinkTimer.current = setTimeout(() => setClosed(false), BLINK_MS);

    if (s.streak >= HAPPY_AFTER) {
      setHappy(true);
      clearTimeout(happyTimer.current);
      happyTimer.current = setTimeout(() => setHappy(false), HAPPY_MS);
    }
  }, []);

  const eyesShut = closed || happy;

  return (
    <div className="my-4 flex flex-col items-center">
      <button
        type="button"
        onClick={pet}
        onPointerEnter={preloadAll}
        onFocus={preloadAll}
        aria-label="Pet the cat"
        className="relative mx-auto aspect-square w-full max-w-[260px] cursor-pointer touch-manipulation select-none [-webkit-tap-highlight-color:transparent]"
      >
        <span ref={body} className="absolute inset-0 block origin-bottom">
          <Image
            src="/press/scrollcat.webp"
            alt="Woodcut of the ScrollCat orange tabby sitting on a stack of books"
            fill
            sizes="260px"
            draggable={false}
            className={`ink-art object-contain ${eyesShut ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src="/press/scrollcat-happy.webp"
            alt=""
            aria-hidden
            fill
            sizes="260px"
            loading="eager"
            draggable={false}
            className={`ink-art object-contain ${eyesShut ? "opacity-100" : "opacity-0"}`}
          />
        </span>
      </button>
      <p className="label mt-1 text-[10px] opacity-60" aria-hidden>
        Tap the cat
      </p>
    </div>
  );
}

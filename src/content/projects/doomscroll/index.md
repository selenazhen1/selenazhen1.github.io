---
title: Doomscroll — 3 lb Beetleweight Combat Robot
section: design
organization: ASME at UCLA
dates: Oct 2026 – Present
startDate: 2026-10-01
role: Chassis & Weapon Design
tools: ['SolidWorks (CAD, mass properties)', GoodNotes (concept sketching), 3D printing]
status: in-progress
summary: >-
  A 3 lb beetleweight vertical spinner built to SPARC rules. I'm leading the robot's design, and
  after the preliminary design review I redesigned the weapon from about 50 J to about 250 J of
  stored energy.
cover: ./concept-sketch.png
coverPosition: 82% 50%
coverAlt: >-
  Hand-drawn concept sketch of the updated design in top, side, and isometric views on grid paper,
  color-coded with a legend: chassis in black, wheels in pink, long forks in red, weapon plates in
  purple, and the new, larger weapon in green.
coverCaption: >-
  Top, side, and isometric views of the updated concept with the new weapon, color-coded: chassis
  (black), wheels (pink), long forks (red), weapon plates (purple), and weapon (green).
gallery:
  - src: ./first-weapon-sketch.png
    alt: >-
      Sketch of the first weapon, a compact single-tooth hook with a shaft hole, annotated "AR500:
      3/8 in", "shaft center to tip: 2.4 in", and a 0.9 in spike width.
    caption: >-
      The first weapon, a compact single-tooth hook in 3/8 in AR500, 2.4 in from the shaft center to
      the tip. It stored only about 50 J, so I replaced it.
  - src: ./weapon-sketch.png
    alt: >-
      Sketch of the redesigned weapon, a tall blade with a wide upper end, a hub circle marked "Ø1.25
      in", a 6 in overall height, and notes reading "AR500: 1/4 in" and "shaft center to tip: 3.25
      in".
    caption: >-
      The new weapon: 6 in tall, cut from 1/4 in AR500, 3.25 in from the shaft center to the tip,
      with a 1.25 in diameter hub section.
  - src: ./weapon-cad.jpg
    alt: >-
      SolidWorks render of the redesigned weapon: a gray steel blade with a large cutout in its wide
      upper end, an angled tooth at one corner, three small holes around the hub, and a
      center-of-mass symbol in the shaft hole.
    caption: >-
      The new weapon in SolidWorks (0.556 lb), with the striking tooth on the angled face of the
      wide end. The large cutout and three small holes put the center of mass on the shaft axis,
      marked by the symbol in the shaft hole.
  - src: ./chassis-frame-rev1.jpg
    alt: >-
      SolidWorks screenshot of the first chassis frame revision: a gray U-shaped frame with thick side
      walls, wheel pockets with axle holes, and a slanted front.
    caption: >-
      First revision of the chassis frame in SolidWorks (DS-CH-Frame-Rev1), to be 3D printed. Each
      side wall has a pocket for the two wheels with holes for the axles, and the slanted front works
      as a wedge.
  - src: ./interior-layout.png
    alt: >-
      Top-view sketch of the chassis interior with color-coded blocks for the battery, two
      gearmotors, weapon motor, ESCs, power distribution board, and receiver.
    caption: >-
      Rough placement of every electronic part inside the chassis: battery, power distribution
      board, gearmotors, weapon motor, ESCs, and receiver. I used this layout to set the interior at
      7 × 4 × 2 in.
    wide: true
featured: true
order: 2
---

## Overview

Doomscroll is a 3 lb beetleweight combat robot I'm designing with a team of four in UCLA's ASME
club, built to SPARC beetleweight rules. The team split the robot into four subsystems: chassis,
weapon, drivetrain, and electronics. I'm responsible for the chassis and weapon, but I've been
driving the design of the whole robot so far.

The robot is a vertical spinner with a single-tooth AR500 steel weapon, a 3D-printed chassis with a
slanted front wedge, side forks, aluminum front armor, and four belt-linked wheels. After the
preliminary design review in November 2026, I redesigned the weapon: its stored energy went from
about 50 J to about 250 J, which clears our 150 J target. I'm now finishing the full CAD assembly
for the final design review in January 2027.

## The problem

We started from a blank page with a hard limit: the whole robot — weapon, armor, motors, and battery
— had to stay under 3 lb and still survive being hit by other robots. Every choice affects weight,
durability, and where the center of mass ends up. We also set a performance target: the weapon had
to store at least 150 J of kinetic energy at full speed. Before I could CAD anything, I had to know
the size of every part and justify every dimension.

## Weapon redesign

### Weapon type

I chose a vertical spinner. A vertical spinner hits upward, so each hit can flip or launch the
opponent, which suits an aggressive, attacking style. Horizontal spinners usually hit sideways and
can leave the robot easier to flip with a wedge.

### First weapon, and why I replaced it

My first weapon was a small single-tooth hook cut from 3/8 in AR500 steel, 2.4 in from the shaft
center to the tip. When I calculated its stored energy, it came to only about 50 J — a third of our
150 J target. The problem was that most of its mass sat close to the shaft.

Stored energy is <var>E</var> = ½<var>I</var><var>ω</var>², where <var>I</var> is the moment of inertia and <var>ω</var> is the spin speed. Mass far
from the axis adds much more to <var>I</var> than mass near it, so a small, compact weapon can't store much
energy, no matter how thick it is.

### New weapon

I redesigned the weapon to be larger and thinner. It's now cut from 1/4 in AR500 instead of 3/8 in,
and the weight I saved went into making it bigger: 6 in tall, with the striking tooth 3.25 in from
the shaft center. The tooth is on the wide end of the weapon. The weapon spins upward into the
opponent, so the angled face of this end is what hits. The blade weighs 0.556 lb in CAD.

A single-tooth weapon is unbalanced, so I used SolidWorks mass properties to move the center of mass
onto the center of the shaft hole. I did this with a large cutout in the upper section and three
small holes around the hub, and I'll refine both as the design is finalized.

| Property                      | First weapon | New weapon |
| ----------------------------- | ------------ | ---------- |
| AR500 thickness               | 3/8 in       | 1/4 in     |
| Shaft center to tip           | 2.4 in       | 3.25 in    |
| Stored energy (target: 150 J) | ~50 J        | ~250 J     |

### Weapon energy and speed

I took the moment of inertia from SolidWorks and combined it with the motor's speed. The weapon
motor is a 2200 kV brushless motor on a 3S battery, connected to the weapon through a 2.5:1 gear
reduction. That gives the weapon about 250 J of stored energy — well above the 150 J target — at a
tip speed of about 80 m/s (around 9,250 RPM). The reduction trades some speed for torque, which this
small motor needs to bring a heavy steel weapon up to speed in a reasonable time.

### Improving tip speed

80 m/s is on the low side, so I'm looking at ways to raise it:

- **Lower the gear reduction (my current plan).** Tip speed is proportional to the weapon's RPM, so
  going from 2.5:1 to 2:1 would raise it from about 80 m/s to about 100 m/s. Because energy scales
  with speed squared, stored energy would rise to roughly 390 J. The trade-off is less torque: the
  weapon would take longer to spin up and the motor would draw more current, so I need to check
  that against the motor's rating (about 12 A for 60 s).
- **Raise the voltage.** A 4S battery would add about 33% more speed. The weapon ESC and drive
  electronics support 4S, but this weapon motor is only rated for 2–3S, so this would need a
  different motor.
- **Lengthen the weapon or move more of its mass to the outer edge.** A longer weapon raises both
  tip speed and energy; moving mass outward raises energy. Both are limited by the robot's size and
  the 3 lb weight limit.

| Gear reduction  | Tip speed | Stored energy |
| --------------- | --------- | ------------- |
| 2.5:1 (current) | ~80 m/s   | ~250 J        |
| 2:1 (planned)   | ~100 m/s  | ~390 J        |

There's a trade-off on the other side too. A lower tip speed gives a single-tooth weapon more
“bite,” meaning the tooth digs deeper into the opponent on each hit. I'll balance tip speed against
bite and spin-up time as I finalize the gear ratio.

## Chassis and drivetrain

### Chassis

The design review taught us that we don't need as much metal as we first thought. The entire
chassis will be 3D printed, and the only metal outside the weapon will be the front aluminum armor
plates. The interior is 7 × 4 × 2 in, which I sized from my sketch of the electronics layout. The
frame walls start at 3/8 in thick, with top and bottom plates about 1/16 in thick. Pockets in the
side walls hold the wheels, with axle holes through the walls. I modeled the first revision of the
frame in SolidWorks (DS-CH-Frame-Rev1).

### Front wedge and forks

At first I wanted two short forks in the middle near the weapon, but they would have been hard to
manufacture and mount. Instead, I slanted the entire front of the chassis frame so it works as a
wedge to get under other robots and lift them into the weapon. Long 0.4 in thick forks run along
each side of the robot, and the front is armored with roughly 1/4 in aluminum plates.

### Wheels and drivetrain

Each side has two wheels, both 1.5 in in diameter and 0.6 in wide. A gearmotor drives one wheel on
each side, and a belt links it to the second wheel, so all four wheels are driven. My first design
used a large driven front wheel and a smaller unpowered rear wheel, mainly to shift weight toward
the back. I changed to equal, belt-linked wheels because driving all four gives more traction and
much more control when driving. The extra weight of the belt is worth it.

### Prototyping plan

Before we manufacture the real robot in AR500, aluminum, and the final print material, I plan to 3D
print a small model of the full design. This lets me check fit, clearances, and assembly, and catch
problems before we commit to expensive materials and machining.

## Electronics

Every part is sized to fit the interior layout and compatible with a 3S battery.

| Component          | Part                                                    | Key specs                                                               |
| ------------------ | ------------------------------------------------------- | ----------------------------------------------------------------------- |
| Drive motors (×2)  | Just ’Cuz Robotics Blitz Pro 24 mm, brushless gearmotor | 5.2:1 gearbox, ~1500 RPM output on 3S, 70.5 g each, 6 mm steel D-shaft  |
| Drive ESCs (×2)    | JCR-RC Mini 35A, AM32 firmware                          | Recommended by the manufacturer for the Blitz gearmotors                |
| Weapon motor       | 2200 kV brushless outrunner (A2212-class)               | Rated for 2–3S, ~49 g; drives the weapon through a 2.5:1 gear reduction |
| Weapon ESC         | Readytosky 35A, BLHeli_S firmware                       | Rated for 2–6S, 13 × 29 mm                                              |
| Battery            | 3S 2200 mAh LiPo                                        | XT60 connector                                                          |
| Power distribution | Just ’Cuz Basic PD Board                                | 32 × 20 mm, XT30 outputs                                                |
| Power switch       | FingerTech Mini Switch                                  | 12.7 × 12.7 × 6.35 mm, 2.15 g                                           |
| Receiver           | FlySky FS-iA6B                                          | 6 channels, 14.9 g                                                      |

## Results

- Presented the preliminary design review in November 2026
- Redesigned the weapon from about 50 J to about 250 J of stored energy, clearing the 150 J target,
  at a tip speed of about 80 m/s
- Balanced the single-tooth weapon in CAD so its center of mass sits on the shaft axis
- Simplified the chassis to a fully 3D-printed design with aluminum front armor, cutting weight and
  making it easier to build
- Switched to four belt-linked driven wheels for better control
- Selected an electronics package where every part is sized and compatible with a 3S battery
- Full CAD assembly in progress for the January 2027 final design review

## What I learned

This project taught me the engineering design process from the ground up: defining requirements,
justifying each decision, and checking how one choice affects everything else before starting CAD.

The most important lesson so far came from the weapon. My first design looked reasonable but fell
far short of our target. Running the numbers showed me that stored energy depends on where the mass
sits, not just how much there is, and that changed how I designed the second weapon. I also learned
that a motor's speed is only part of the picture: gear ratio decides how speed, torque, spin-up
time, and energy trade against each other.

The design review taught me to question my assumptions, such as how much metal the chassis really
needed. Since this is still a prototype, I expect parts of it to change, and I'm planning a printed
model so those changes are cheap to make.

## Next steps

- **Final design review** — January 2027
- Finish the full CAD assembly
- Finalize the weapon gear ratio (2.5:1 or 2:1), balancing tip speed against bite and spin-up time
- 3D print a small model of the full design to check fit, clearances, and assembly before
  manufacturing

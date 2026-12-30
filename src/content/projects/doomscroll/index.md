---
title: Doomscroll — 3 lb Beetleweight Combat Robot
section: design
organization: ASME at UCLA — Combat Robotics
dates: Oct 2026 – Present
startDate: 2026-10-01
role: Weapon & Chassis Design
tools:
  - SolidWorks 2026
  - SolidWorks Simulation
  - RunAmok spinner calculator
  - GoodNotes
  - 3D printing
status: in-progress
summary: >-
  I'm designing the weapon and chassis for a 3 lb vertical spinner. Moving more of the weapon's mass
  to the rim raised its projected stored energy from about 50 J to 400 J, and I balanced it to
  within 0.003 in of the spin axis in CAD.
cover: ./weapon-pulley.jpg
coverAlt: >-
  Front view of the Doomscroll CAD assembly. A gray steel spinner rises between two upright holders,
  with a grooved hub, an orange motor, and color-coded electronics inside the chassis.
coverCaption: >-
  My current SolidWorks assembly shows the Rev2 weapon clamped between two aluminum hubs, one with
  a belt groove. The two holders sit between the drive gearmotors and wheels, with the electronics
  inside the chassis.
gallery:
  - src: ./weapon-pulley-closeup.jpg
    alt: >-
      Side view of the hub showing the belt groove and recessed screw holes behind the gray weapon
      holder, with the shaft hole near the top of the holder.
    caption: >-
      Four #10-32 button-head screws clamp the weapon between the aluminum hubs. This close-up shows
      the belt groove on the pulley hub and the shaft hole in the 1/2 in holder.
  - src: ./weapon-cad.jpg
    alt: >-
      Early Rev2 model with a large window in the wide end, three small holes above the shaft hole,
      and a center-of-mass marker inside it.
    caption: >-
      In this early version of Rev2, I used three small holes and a large window to bring the center
      of mass closer to the spin axis. I later switched to a four-hole hub pattern and brought the
      offset down to 0.003 in.
  - src: ./concept-sketch.png
    alt: >-
      Hand-drawn top, side, and isometric views on grid paper showing two long forks extending past
      the wheels on either side of the vertical spinner.
    caption: >-
      My GoodNotes concept sketch shows the chassis in black, wheels in pink, long forks in red,
      weapon plates in purple, and weapon in green.
    wide: true
  - src: ./chassis-interior.jpg
    alt: >-
      Overhead CAD view with the weapon removed. Two gray holders stand between the orange weapon
      motor and yellow receiver, with a green battery along the back wall and a gearmotor on each side.
    caption: >-
      I removed the weapon from the CAD view to show the electronics around the two holders. The
      power distribution board sits on the battery, with a drive gearmotor and speed controller on
      each side of the chassis.
    wide: true
featured: true
order: 2
---

## Overview

Doomscroll is a 3 lb combat robot I'm designing with a team of four in UCLA's ASME club. We're
following SPARC beetleweight rules, and I'm responsible for the weapon and chassis.

I designed a vertical spinner with a single-tooth AR500 steel weapon. The belt drive gives it a
reduction of about 2:1. I designed the complete weapon mount, including the dead shaft, bearings,
and machined aluminum hubs. The chassis has a slanted front, side forks, aluminum front armor, and
four belt-linked drive wheels.

I presented Doomscroll at our preliminary design review in November 2026. I'm now finishing the
full CAD assembly for the final design review the week of January 11, 2027. We haven't built or
tested the robot yet. The performance figures below come from CAD and design calculations.

## The problem

We started from a blank page with a hard limit. The whole robot, including the weapon, armor,
motors, and battery, had to stay under 3 lb and still survive hits from other robots. Every choice
affects weight, durability, and where the center of mass ends up. Before I started CAD, I had to
know the size of each part and justify every dimension.

Our club leads recommended a weapon tip speed of about 250 mph (110 m/s). They also warned that
above about 250 J of stored energy, recoil could damage our own robot. My goal was to store at
least 150 J.

## Weapon redesign

### First design (Rev1)

I chose a vertical spinner because it hits upward and can flip or launch an opponent, which suits
an aggressive driving style. Horizontal spinners usually hit sideways and can be easier to flip
with a wedge.

My first weapon was a small single-tooth hook in 3/8 in AR500 steel. It measured 2.4 in from the
shaft center to the tip. When I calculated its stored energy, I got about 50 J, only a third of my
target. Most of the mass sat close to the shaft.

Stored kinetic energy is <var>KE</var> = ½<var>I</var><var>ω</var>², where <var>I</var> is the
moment of inertia and <var>ω</var> is the spin speed. Mass farther from the axis contributes much
more to <var>I</var>. Making the hook thicker would still leave most of that extra mass close to
the shaft.

### Moving mass to the rim (Rev2)

I switched to thinner 1/4 in AR500 and used the weight I saved to make the weapon larger. I drew
a large outer ring with a window through it and a long tail that carries the striking tooth. The
tip is now 3.24 in from the spin axis and sweeps a circle about 6.5 in across.

The weapon weighs about 0.55 lb in CAD. SolidWorks Mass Properties gave me a moment of inertia of
2.335 lb·in² (0.000683 kg·m²). That's about **eight times the moment of inertia** of Rev1 for less
than twice the mass.

### Balancing the weapon

My first version of Rev2 had its center of mass 0.065 in off the spin axis. That sounds tiny, but
the shaking force is <var>F</var> = <var>m</var><var>e</var><var>ω</var>², where <var>m</var>
is the weapon mass and <var>e</var> is the offset. At full speed, that worked out to about 480 N,
roughly 36 times the weight of the whole robot.

I adjusted the window and counterweight geometry over several rounds, checking Mass Properties
after each change. I brought the offset down to **0.003 in**, inside my 0.005 in target. When I
added a fourth bolt hole for the hubs, I checked again. The offset was still 0.003 in.

| Rev2 balance                          | Initial  | Revised  |
| ------------------------------------- | -------- | -------- |
| Center-of-mass offset                 | 0.065 in | 0.003 in |
| Estimated shaking force at full speed | ~480 N   | ~20 N    |

I also completed an initial static finite element analysis (FEA) of the weapon in SolidWorks
Simulation.

## Choosing the belt reduction

I entered the moment of inertia from SolidWorks into the RunAmok spinner calculator to compare
three reductions. The weapon motor is a 2200 kV brushless outrunner on a 3S battery. I assumed the
weapon would reach about 85% of its free speed and used 32 mΩ for the motor's internal resistance,
following club guidance.

I compared the projected speed and energy with the time it would take to spin up and the bite,
or how deep the tooth can dig into the opponent on each hit.

| Estimate        | 3:1    | 2.5:1  | 2:1     |
| --------------- | ------ | ------ | ------- |
| Speed (RPM)     | 6,900  | 8,300  | 10,400  |
| Tip speed       | 60 m/s | 72 m/s | 89 m/s  |
| Stored energy   | 180 J  | 260 J  | 400 J   |
| Bite            | 17 mm  | —      | 11.6 mm |
| Spin-up at 12 A | 3 s    | —      | 7 s     |

I chose **2:1** to get closer to the club's 110 m/s recommendation. That gives a projected tip
speed of 89 m/s (about 200 mph), but the tooth gets less bite and the motor takes about 7 s to
spin up at 12 A. I also expect the small motor to run hot.

At about 400 J, I'm above the club's 250 J recoil warning. I plan to cap the throttle on the
transmitter and stiffen the weapon mounts with a cross-brace. I can also add reinforcement plates.
A larger motor in the 28xx–35xx size range is a possible future upgrade.

## Weapon mount and belt drive

### Shaft and holders

I designed the weapon around a dead shaft. The shaft stays still while the weapon spins around it
on bearings. I chose a partially threaded 1/4″-20 × 2-1/2″ socket head cap screw for the shaft.
The bearings sit on the smooth, unthreaded section, and a nylon-insert locknut clamps the shaft
through two 3D-printed holders.

I chose 1/2 in holders over 3/8 in ones for stiffness. At 1/2 in thick, the printed parts weigh
about as much as 1/4 in aluminum parts. I specified an oil-embedded bronze sleeve bushing for a
press fit in each shaft hole. The $1.31 sleeve bushing does the same job as the $22 flanged bushing
I first considered.

### Hubs

Four #10-32 screws on a 1.35 in bolt circle clamp the weapon between two machined 6061 aluminum
hubs. I added the fourth hole at the bottom so the hubs clamp evenly all the way around.

Each hub has a 19 mm boss that fits into the weapon's 0.75 in center hole. I left a 0.35 mm gap
between the bosses so the screws pull the hubs tight against the weapon's faces before the bosses
touch. I'll measure the hole after waterjet cutting and set the boss fit on the lathe.

### Bearings and load path

The hubs ride on two shielded R4 ball bearings. Open bearings would let debris in, and the 316
stainless steel bearings I considered were rated for only about 2,300 RPM. Needle bearings would
have required a hardened shaft and thrust washers.

I traced the clamping load from one holder through the spacer, bearing inner ring, inner sleeve,
second bearing inner ring, and second spacer to the other holder. The spacers and sleeve touch
only the inner rings, so the clamping load stays off the spinning parts.

### Belt drive

I added a belt groove to one hub so it doubles as the weapon pulley. A 1/8 in round O-ring belt
connects the 25 mm motor pulley to the 46 mm groove on the hub, giving a reduction of approximately
2:1. I chose a U-shaped groove because a V-groove would have needed more width and depth
and cut into the bolt holes. The round belt can also slip a little on a hard hit to protect the
motor.

The motor and weapon axes need to be at least 40 mm apart. Once I set the spacing, I'll use the
belt-length formula and order an O-ring about 8% shorter than the calculated length to keep it
tight.

### Motor mount

I first considered cutting a large window through one holder for the weapon motor, but that would
have cut through the main load path. Instead, I designed a blind pocket with a 6 mm wall behind
the motor. I slotted the shaft hole so I can slide the motor to tension the belt and left about
1 mm of clearance around the motor's spinning outer case.

## Chassis and drivetrain

### Chassis

I sized the 7 × 4 × 2 in chassis interior from my sketch of the electronics layout. Regular PLA
would likely shatter on impact, so my leading option is ultra-high-molecular-weight polyethylene
(UHMW). I set up a custom UHMW material in SolidWorks 2026 so I could check the weight in CAD.

I slanted the front of the chassis so it acts as a wedge to get under opponents and lift them into
the weapon. Long 3D-printed forks run along each side, and I'm designing aluminum plates to armor
the front.

### Wheels and drivetrain

My first design had one large driven wheel and one smaller unpowered wheel on each side. I switched
to equal wheels because driving all four gives me more traction and control. Each wheel is about
1.75 in in diameter and 0.6 in wide. A gearmotor drives one wheel on each side, and a belt links
it to the second wheel.

## Electronics

In the CAD assembly, the battery sits along one long wall with the power distribution board on
top. A drive gearmotor and its electronic speed controller (ESC) sit on each side, connected to
the wheels. The two weapon holders stand in the middle of the chassis, with the weapon motor and
its ESC on one side and the receiver and power switch on the other.

| Component          | Part and specifications                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Drive motors (×2)  | **Just ’Cuz Robotics Blitz Pro** 24 mm brushless gearmotors, 5.2:1 gearbox, ~1,500 RPM output on 3S, 70.5 g each, 6 mm steel D-shaft        |
| Drive ESCs (×2)    | **JCR-RC Mini 35A** with AM32 firmware, recommended by the manufacturer for the Blitz gearmotors                                            |
| Weapon motor       | **QWinOut 2212** 2200 kV brushless outrunner, 47 g, 3.17 mm shaft, rated for 12 A for 60 s, with an approximately 2:1 O-ring belt reduction |
| Weapon ESC         | **Readytosky 35A** with BLHeli_S firmware, rated for 2–6S, 13 × 29 mm                                                                       |
| Battery            | **3S 2200 mAh LiPo** with an XT60 connector                                                                                                 |
| Power distribution | **Just ’Cuz Basic PD Board**, 32 × 20 mm, XT30 outputs                                                                                      |
| Power switch       | **FingerTech Mini Switch**, 12.7 × 12.7 × 6.35 mm, 2.15 g                                                                                   |
| Receiver           | **FlySky FS-iA6B**, 6 channels, 14.9 g                                                                                                      |

## Results

- I presented Doomscroll at the preliminary design review in November 2026.
- Moving mass to the rim raised projected stored energy from about 50 J in Rev1 to about 400 J
  in Rev2 at 2:1, with a projected tip speed of 89 m/s.
- I reduced the weapon's center-of-mass offset from 0.065 in to 0.003 in in CAD. That brought
  the estimated shaking force at full speed down from about 480 N to 20 N.
- I compared three reductions, chose 2:1, and documented how I plan to manage recoil and motor
  heating.
- I designed a complete belt-driven mount on a dead shaft, choosing low-cost off-the-shelf parts
  where possible.
- I completed an initial static FEA study of the weapon in SolidWorks Simulation.

## What I learned

This project taught me the engineering design process from the ground up. I had to define
requirements, justify each decision, and check how it affected the rest of the robot.

My first weapon looked reasonable but fell far short of my target. Running the numbers showed me
how much it matters where the mass sits. Balancing taught me a similar lesson about small errors.
An offset of 0.065 in sounds tiny until you see that it creates hundreds of newtons of shaking
force at speed.

Choosing the reduction meant weighing tip speed and energy against bite, spin-up time, and recoil.
I had to pick one ratio and write down what I was giving up. Designing the mount taught me to
trace the load path through every part and to explain each choice, from shielded bearings that
keep out debris to a cheap bushing that does the same job as an expensive one and a belt that can
slip before the motor breaks.

## Next steps

I'm finishing the full CAD assembly for our final design review the week of January 11, 2027.

- Add the 6.5 in sweep circle to the assembly and run Interference Detection in SolidWorks. Move
  the battery and connectors clear of the weapon and belt path.
- Check that the weapon axis sits at least about 85 mm above the ground.
- Set the motor-to-weapon spacing, order the O-ring belt, and finish modeling the spacers, sleeve,
  and motor pulley.
- Check the balance of the whole spinning assembly, including the weapon, both hubs, and screws.
  Confirm that the robot weighs less than 3 lb.
- Run further stress simulations on the weapon to build on the initial static study.
- 3D print a small model of the full design to catch problems before we commit to expensive
  materials and machining.

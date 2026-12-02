/* -----------------------------------------------------------------------
   MORE MULTIPLE-CHOICE QUESTIONS: PHYSICS (v6.3)
   Multiple choice is about an eighth of every Physics paper. These add 2 to 4
   original questions per learning point, more for points that carry more
   marks in recent mark schemes (js/frequency-physics.js). Same format as the
   lesson files: [question, [4 options], index of answer, explanation].
   g = 9.81 N kg⁻¹ throughout. Written for this app, not copied from Pearson.
   ----------------------------------------------------------------------- */
var MCQ_MORE = typeof MCQ_MORE !== "undefined" ? MCQ_MORE : {};
(() => {
const M = (id, ...qs) => { (MCQ_MORE[id] = MCQ_MORE[id] || []).push(...qs); };

/* ---------- Unit 1: mechanics and materials ---------- */
M("ph-mech.0",
  ["A car travelling at 30 m s⁻¹ brakes uniformly to rest in 60 m. What is its deceleration?",
    ["0.50 m s⁻²", "3.75 m s⁻²", "7.5 m s⁻²", "15 m s⁻²"], 2,
    "Use v² = u² + 2as with v = 0: a = u² ÷ 2s = 900 ÷ 120 = 7.5 m s⁻². Forgetting the 2 gives 15 m s⁻²."],
  ["A ball is thrown vertically upwards at 15 m s⁻¹. Ignoring air resistance, how high does it rise?",
    ["1.53 m", "11.5 m", "22.9 m", "0.76 m"], 1,
    "At the top v = 0, so s = u² ÷ 2g = 225 ÷ (2 × 9.81) = 11.5 m. Using u² ÷ g gives 22.9 m."]);

M("ph-mech.1",
  ["What does the gradient of a displacement–time graph represent?",
    ["Acceleration", "Velocity", "Distance travelled", "Force"], 1,
    "Gradient = change in displacement ÷ time = velocity. The gradient of a velocity–time graph is acceleration."],
  ["A velocity–time graph rises in a straight line from 0 to 12 m s⁻¹ in 4.0 s. What is the displacement in this time?",
    ["3.0 m", "12 m", "24 m", "48 m"], 2,
    "Displacement is the area under the graph: a triangle, ½ × 4.0 × 12 = 24 m. Using a rectangle gives 48 m."]);

M("ph-mech.2",
  ["A 30 N force acts at 30° above the horizontal. What is its horizontal component?",
    ["15 N", "26 N", "30 N", "52 N"], 1,
    "Horizontal component = F cos θ = 30 × cos 30° = 26 N. 15 N is the vertical component, F sin θ."],
  ["Forces of 3.0 N and 4.0 N act at right angles to each other. What is the size of the resultant?",
    ["1.0 N", "5.0 N", "7.0 N", "12 N"], 1,
    "Use Pythagoras: √(3.0² + 4.0²) = 5.0 N. 7.0 N would only be right if the forces acted in the same direction."],
  ["Two forces of 5 N and 8 N act at a point. Which resultant is impossible?",
    ["2 N", "3 N", "10 N", "13 N"], 0,
    "The resultant lies between 8 − 5 = 3 N (opposite directions) and 8 + 5 = 13 N (same direction). 2 N is below the minimum."]);

M("ph-mech.3",
  ["A ball rolls off a table 1.25 m high at 2.0 m s⁻¹. How far from the table does it land? Ignore air resistance.",
    ["0.25 m", "0.50 m", "1.01 m", "2.5 m"], 2,
    "Vertical: t = √(2h ÷ g) = √(2.5 ÷ 9.81) = 0.505 s. Horizontal speed is constant, so distance = 2.0 × 0.505 = 1.01 m."],
  ["A projectile is launched at 20 m s⁻¹ at 30° above the horizontal. How long does it take to reach its highest point?",
    ["0.51 s", "1.02 s", "1.77 s", "2.04 s"], 1,
    "Vertical component = 20 sin 30° = 10 m s⁻¹. At the top the vertical velocity is zero: t = 10 ÷ 9.81 = 1.02 s. 2.04 s is the total time of flight."],
  ["Ignoring air resistance, what happens to the horizontal component of a projectile's velocity?",
    ["It increases", "It stays constant", "It decreases to zero at the top", "It changes direction"], 1,
    "No horizontal force acts, so there is no horizontal acceleration. Only the vertical component changes, at 9.81 m s⁻² downwards."]);

M("ph-mech.4",
  ["A 1200 kg car has a driving force of 3000 N and resistive forces of 600 N. What is its acceleration?",
    ["0.50 m s⁻²", "2.0 m s⁻²", "2.5 m s⁻²", "3.0 m s⁻²"], 1,
    "Resultant force = 3000 − 600 = 2400 N. a = F ÷ m = 2400 ÷ 1200 = 2.0 m s⁻². Ignoring resistance gives 2.5 m s⁻²."],
  ["A skydiver falls at terminal velocity. Which statement is correct?",
    ["The weight is greater than the air resistance", "The resultant force is zero", "The acceleration is 9.81 m s⁻²", "There is no air resistance"], 1,
    "At terminal velocity the drag equals the weight, so the resultant force and the acceleration are both zero, and the velocity is constant."],
  ["A 2.0 kg box is pulled along a floor by a 10 N horizontal force. Friction is 4.0 N. What is its acceleration?",
    ["2.0 m s⁻²", "3.0 m s⁻²", "5.0 m s⁻²", "7.0 m s⁻²"], 1,
    "Resultant force = 10 − 4.0 = 6.0 N, so a = 6.0 ÷ 2.0 = 3.0 m s⁻². Ignoring friction gives 5.0 m s⁻²."],
  ["A 70 kg person stands in a lift accelerating upwards at 1.5 m s⁻². What is the force of the floor on the person?",
    ["105 N", "582 N", "687 N", "792 N"], 3,
    "R − mg = ma, so R = m(g + a) = 70 × (9.81 + 1.5) = 792 N. The floor must push harder than the weight (687 N) to accelerate the person upwards."]);

M("ph-mech.5",
  ["What is the weight of a 5.0 kg mass on the Moon, where g = 1.6 N kg⁻¹?",
    ["3.1 N", "5.0 N", "8.0 N", "49 N"], 2,
    "W = mg = 5.0 × 1.6 = 8.0 N. The mass is still 5.0 kg; 49 N is its weight on Earth."],
  ["How do mass and weight change when an astronaut travels from Earth to the Moon?",
    ["Both decrease", "Mass stays the same; weight decreases", "Mass decreases; weight stays the same", "Neither changes"], 1,
    "Mass is the amount of matter and is the same everywhere. Weight is the gravitational force, mg, and g is smaller on the Moon."],
  ["In core practical 1, why are light gates better than a hand-operated stopwatch for timing a falling ball?",
    ["They are cheaper", "They remove human reaction time, which is large compared with the short fall time", "They measure the mass", "They slow the ball down"], 1,
    "A fall of about a metre takes under half a second, so a reaction time of about 0.2 s would give a large error. Light gates record times electronically."]);

M("ph-mech.6",
  ["A book rests on a table. What is the Newton's third law partner of the book's weight?",
    ["The upward force of the table on the book", "The gravitational pull of the book on the Earth", "The downward push of the book on the table", "The table's weight"], 1,
    "Third-law pairs act on different bodies and are the same type of force. The Earth pulls the book down, so the book pulls the Earth up, by gravity."],
  ["Which statement is true of every Newton's third law pair of forces?",
    ["They act on the same body", "They are equal in size, opposite in direction, of the same type and act on different bodies", "They always cancel out", "One is always larger"], 1,
    "Because they act on different bodies, a third-law pair never cancels. Balanced forces on one body are a different idea (Newton's first law)."]);

M("ph-mech.7",
  ["A 2.0 kg trolley at 3.0 m s⁻¹ hits a stationary 1.0 kg trolley and they stick together. What is their speed afterwards?",
    ["1.5 m s⁻¹", "2.0 m s⁻¹", "3.0 m s⁻¹", "6.0 m s⁻¹"], 1,
    "Momentum before = 2.0 × 3.0 = 6.0 kg m s⁻¹. After: 3.0 kg × v = 6.0, so v = 2.0 m s⁻¹."],
  ["What is the momentum of a 0.15 kg ball moving at 20 m s⁻¹?",
    ["0.0075 kg m s⁻¹", "3.0 kg m s⁻¹", "30 kg m s⁻¹", "133 kg m s⁻¹"], 1,
    "p = mv = 0.15 × 20 = 3.0 kg m s⁻¹. Momentum is a vector, in the direction of the velocity."]);

M("ph-mech.8",
  ["A beam is pivoted at its centre. A 50 N weight hangs 0.60 m to the left of the pivot. What downward force 0.80 m to the right of the pivot balances it?",
    ["30 N", "37.5 N", "50 N", "66.7 N"], 1,
    "Clockwise moments = anticlockwise moments: F × 0.80 = 50 × 0.60 = 30 N m, so F = 37.5 N. The beam's own weight acts at the pivot, so has no moment."],
  ["What is the moment of a 20 N force acting at right angles to a spanner, 0.50 m from the nut?",
    ["0.025 N m", "10 N m", "20.5 N m", "40 N m"], 1,
    "Moment = force × perpendicular distance = 20 × 0.50 = 10 N m. Dividing gives 40, which has the wrong units."],
  ["Which two conditions must both be met for an object to be in equilibrium?",
    ["Zero velocity and zero acceleration", "Zero resultant force and zero resultant moment", "Equal masses on each side", "Zero weight and zero friction"], 1,
    "With no resultant force there is no linear acceleration, and with no resultant moment there is no turning. The object may still move at constant velocity."],
  ["A uniform 4.0 m plank weighing 200 N rests on supports at each end. A 600 N person stands 1.0 m from the left end. What is the force from the right-hand support?",
    ["250 N", "400 N", "550 N", "800 N"], 0,
    "Take moments about the left support: R × 4.0 = 200 × 2.0 + 600 × 1.0 = 1000, so R = 250 N. The left support takes the rest, 550 N."]);

M("ph-mech.9",
  ["A 50 N force pulls a box 4.0 m along the floor. The force acts at 60° to the direction of motion. How much work does it do?",
    ["100 J", "173 J", "200 J", "0 J"], 0,
    "Only the component along the motion does work: W = Fs cos θ = 50 × 4.0 × cos 60° = 100 J. Using sin 60° gives 173 J."],
  ["What is the kinetic energy of a 0.50 kg ball moving at 6.0 m s⁻¹?",
    ["1.5 J", "3.0 J", "9.0 J", "18 J"], 2,
    "Ek = ½mv² = ½ × 0.50 × 6.0² = 9.0 J. Forgetting to square the speed gives 1.5 J."],
  ["A 60 kg person climbs 3.0 m of stairs. What is their gain in gravitational potential energy?",
    ["18.0 J", "177 J", "1770 J", "17 700 J"], 2,
    "ΔEgrav = mgΔh = 60 × 9.81 × 3.0 = 1770 J. Leaving out g gives 180 J."]);

M("ph-mech.10",
  ["A pendulum bob is released from 0.20 m above its lowest point. Ignoring air resistance, how fast is it moving at the bottom?",
    ["0.63 m s⁻¹", "1.40 m s⁻¹", "1.98 m s⁻¹", "3.92 m s⁻¹"], 2,
    "mgh = ½mv², so v = √(2gh) = √(2 × 9.81 × 0.20) = 1.98 m s⁻¹. The mass cancels."],
  ["A roller-coaster car ends a ride slower than energy conservation predicts. Where has the missing kinetic energy gone?",
    ["It has been destroyed", "Work has been done against friction and air resistance, transferring it to thermal energy", "It is stored as gravitational potential energy only", "It has turned into momentum"], 1,
    "Energy is conserved overall. Resistive forces do work, transferring energy to the surroundings as thermal energy (and some sound)."]);

M("ph-mech.11",
  ["A motor lifts a 50 kg load through 4.0 m in 8.0 s. What is its useful output power?",
    ["25 W", "98 W", "245 W", "1960 W"], 2,
    "Work done = mgh = 50 × 9.81 × 4.0 = 1962 J. Power = 1962 ÷ 8.0 = 245 W. 1960 W forgets to divide by the time."],
  ["A device is 25% efficient. It receives 400 J of energy. How much useful energy does it give out?",
    ["25 J", "100 J", "300 J", "1600 J"], 1,
    "Useful output = efficiency × input = 0.25 × 400 = 100 J. The other 300 J is wasted."]);

M("ph-mat.0",
  ["A 0.50 kg block has a volume of 2.0 × 10⁻⁴ m³. What is its density?",
    ["250 kg m⁻³", "2500 kg m⁻³", "1.0 × 10⁻⁴ kg m⁻³", "4.0 × 10⁻⁴ kg m⁻³"], 1,
    "ρ = m ÷ V = 0.50 ÷ 2.0 × 10⁻⁴ = 2500 kg m⁻³. Multiplying instead gives 1.0 × 10⁻⁴."],
  ["An object floats at rest on water. Which is true?",
    ["The upthrust is less than its weight", "The upthrust equals its weight", "The upthrust is greater than its weight", "There is no upthrust"], 1,
    "It is in equilibrium, so the forces balance. By Archimedes, the weight of water displaced equals the object's weight."],
  ["A 1.0 × 10⁻³ m³ object is fully submerged in water (density 1000 kg m⁻³). What is the upthrust on it?",
    ["0.981 N", "1.00 N", "9.81 N", "98.1 N"], 2,
    "Upthrust = weight of fluid displaced = ρVg = 1000 × 1.0 × 10⁻³ × 9.81 = 9.81 N."],
  ["A block of wood of density 600 kg m⁻³ floats in water of density 1000 kg m⁻³. What fraction of its volume is under water?",
    ["0.40", "0.50", "0.60", "1.67"], 2,
    "Weight = upthrust: ρwood V g = ρwater Vsub g, so Vsub ÷ V = 600 ÷ 1000 = 0.60."]);

M("ph-mat.1",
  ["A sphere of radius 1.0 mm falls at 0.020 m s⁻¹ through oil of viscosity 1.5 Pa s. What is the viscous drag, from Stokes' law?",
    ["1.8 × 10⁻⁴ N", "2.8 × 10⁻⁴ N", "5.7 × 10⁻⁴ N", "5.7 × 10⁻² N"], 2,
    "F = 6πηrv = 6π × 1.5 × 1.0 × 10⁻³ × 0.020 = 5.7 × 10⁻⁴ N. Leaving out π gives 1.8 × 10⁻⁴ N; not converting mm to m gives 5.7 × 10⁻¹ N."],
  ["A ball falls at terminal velocity through a liquid. Which equation is correct?",
    ["Weight = drag", "Weight = upthrust + drag", "Upthrust = weight + drag", "Drag = upthrust"], 1,
    "Weight acts down; upthrust and viscous drag both act up. At terminal velocity there is no resultant force, so W = U + F."],
  ["How does the viscosity of a liquid such as oil change as it is heated?",
    ["It increases", "It decreases", "It stays the same", "It increases then decreases"], 1,
    "Liquids flow more easily when warm. That is why temperature must be controlled in the falling-ball experiment."],
  ["When is Stokes' law valid?",
    ["Only for turbulent flow", "For small spheres moving slowly, with laminar flow", "For any shape at any speed", "Only in gases"], 1,
    "F = 6πηrv applies to a sphere in laminar (streamline) flow. At higher speeds the flow becomes turbulent and the drag is larger."]);

M("ph-mat.2",
  ["A spring has a stiffness of 40 N m⁻¹. What extension does a 2.0 N force produce?",
    ["0.050 m", "0.50 m", "20 m", "80 m"], 0,
    "Hooke's law: x = F ÷ k = 2.0 ÷ 40 = 0.050 m. Multiplying gives 80 m."],
  ["What is the elastic limit?",
    ["The point where the material breaks", "The largest force after which the material still returns to its original length when the force is removed", "The point where force stops being proportional to extension", "The maximum stress"], 1,
    "Beyond the elastic limit the deformation is plastic and permanent. The limit of proportionality, where the graph stops being straight, is usually just before it."]);

M("ph-mat.3",
  ["A force of 200 N acts on a wire of cross-sectional area 1.0 × 10⁻⁷ m². What is the tensile stress?",
    ["2.0 × 10⁻⁵ Pa", "2.0 × 10⁷ Pa", "2.0 × 10⁹ Pa", "5.0 × 10⁻¹⁰ Pa"], 2,
    "Stress = F ÷ A = 200 ÷ 1.0 × 10⁻⁷ = 2.0 × 10⁹ Pa. Stress has the same unit as pressure."],
  ["A 2.0 m wire stretches by 1.0 mm. What is the strain?",
    ["5.0 × 10⁻⁴", "2.0 × 10⁻³", "0.50", "2000"], 0,
    "Strain = extension ÷ original length = 1.0 × 10⁻³ ÷ 2.0 = 5.0 × 10⁻⁴. It has no unit. Not converting mm gives 0.50."],
  ["A material has a stress of 2.0 × 10⁸ Pa at a strain of 1.0 × 10⁻³. What is its Young modulus?",
    ["2.0 × 10⁵ Pa", "2.0 × 10¹¹ Pa", "5.0 × 10⁻¹² Pa", "2.0 × 10⁸ Pa"], 1,
    "E = stress ÷ strain = 2.0 × 10⁸ ÷ 1.0 × 10⁻³ = 2.0 × 10¹¹ Pa, typical of steel."],
  ["In core practical 3, why is a long wire used?",
    ["So it breaks more easily", "So the extension is larger, reducing its percentage uncertainty", "To reduce the stress", "To make it thinner"], 1,
    "Extensions of metal wires are tiny. A longer wire stretches more for the same stress, so the measurement uncertainty is a smaller fraction of it."]);

M("ph-mat.4",
  ["A 20 N force stretches a spring by 0.10 m, within the limit of proportionality. How much elastic strain energy is stored?",
    ["0.5 J", "1.0 J", "2.0 J", "200 J"], 1,
    "Elastic strain energy = area under the force–extension line = ½Fx = ½ × 20 × 0.10 = 1.0 J. Fx alone gives 2.0 J."],
  ["A spring of stiffness 200 N m⁻¹ is stretched by 0.050 m. How much energy does it store?",
    ["0.25 J", "0.50 J", "5.0 J", "10 J"], 0,
    "E = ½kx² = ½ × 200 × 0.050² = 0.25 J. Forgetting the ½ gives 0.50 J; forgetting to square gives 5.0 J."]);

/* ---------- Unit 2: waves and electricity ---------- */
M("ph-wave.0",
  ["Which is a longitudinal wave?",
    ["Light", "Sound", "Waves on a string", "Ripples on water"], 1,
    "In a longitudinal wave the particles oscillate parallel to the direction of energy transfer, forming compressions and rarefactions. All electromagnetic waves are transverse."],
  ["A sound wave of frequency 500 Hz travels at 340 m s⁻¹. What is its wavelength?",
    ["0.068 m", "0.68 m", "1.47 m", "170 000 m"], 1,
    "v = fλ, so λ = v ÷ f = 340 ÷ 500 = 0.68 m. Dividing the other way gives 1.47 m."]);

M("ph-wave.1",
  ["An oscilloscope has a Y-gain of 2.0 V per division. A trace has a peak 3.0 divisions above the centre line. What is the peak voltage?",
    ["0.67 V", "1.5 V", "6.0 V", "12 V"], 2,
    "Peak voltage = divisions × Y-gain = 3.0 × 2.0 = 6.0 V. The peak-to-peak voltage would be 12 V."],
  ["In one method for the speed of sound, a microphone is moved away from a loudspeaker until the trace returns to being in phase with the signal. How far has it moved?",
    ["Half a wavelength", "One wavelength", "Two wavelengths", "A quarter of a wavelength"], 1,
    "Each time the microphone moves one wavelength, the received wave goes through one full cycle and comes back in phase. Then v = fλ."],
  ["Why is it better to measure the distance moved for several wavelengths rather than one?",
    ["It makes the sound louder", "The distance is larger, so its percentage uncertainty is smaller", "It changes the frequency", "It increases the speed of sound"], 1,
    "The uncertainty in judging the in-phase position stays about the same, so spreading it over several wavelengths makes it a smaller fraction."]);

M("ph-wave.2",
  ["What does it mean for two sources to be coherent?",
    ["They have the same amplitude", "They have the same frequency and a constant phase difference", "They are the same colour", "They are in phase at all times only"], 1,
    "Coherent sources keep a fixed phase relationship, so a stable interference pattern forms. They need not be in phase; the phase difference must just stay constant."],
  ["Two in-phase sources produce waves that meet with a path difference of 1.5λ. What happens?",
    ["Constructive interference, a maximum", "Destructive interference, a minimum", "No interference", "The frequency doubles"], 1,
    "A path difference of a whole number plus a half wavelength puts the waves in antiphase, so they cancel. Whole numbers of wavelengths give maxima."],
  ["A phase difference of half a cycle is equal to how many radians?",
    ["π/2", "π", "2π", "180"], 1,
    "One full cycle is 2π radians (360°), so half a cycle is π radians (180°)."],
  ["Two loudspeakers are connected to the same signal generator. Walking in front of them, you hear loud and quiet regions. Why are the quiet regions quiet?",
    ["The speakers are switched off there", "Waves arrive in antiphase and interfere destructively", "Sound is absorbed by the air", "The frequency changes"], 1,
    "At those points the path difference is an odd number of half wavelengths. In practice the sound does not cancel completely because the amplitudes are not equal."]);

M("ph-wave.3",
  ["A string 0.80 m long is fixed at both ends. Waves travel along it at 240 m s⁻¹. What is the frequency of the first harmonic?",
    ["75 Hz", "150 Hz", "192 Hz", "300 Hz"], 1,
    "In the first harmonic the string is half a wavelength long, so λ = 1.60 m. f = v ÷ λ = 240 ÷ 1.60 = 150 Hz. Taking λ = 0.80 m gives 300 Hz."],
  ["Two points on a standing wave lie between the same pair of adjacent nodes. What is the phase difference between them?",
    ["0", "π/2", "π", "2π"], 0,
    "All points between two adjacent nodes move up and down together, in phase, though with different amplitudes. Points in neighbouring loops are in antiphase."],
  ["The tension in a stretched string is increased by a factor of 4. What happens to the frequency of the first harmonic?",
    ["It halves", "It doubles", "It increases by a factor of 4", "It is unchanged"], 1,
    "v = √(T ÷ μ), so four times the tension doubles the wave speed. The wavelength is fixed by the length, so the frequency doubles."],
  ["How is a standing wave formed?",
    ["By one wave reflecting forever", "By two waves of the same frequency travelling in opposite directions superposing", "By two waves of different frequencies", "By refraction"], 1,
    "Usually a wave and its reflection superpose. At nodes they always cancel; at antinodes they add to give the largest amplitude."]);

M("ph-wave.4",
  ["60 W of light falls evenly on an area of 2.0 m². What is the intensity?",
    ["0.033 W m⁻²", "30 W m⁻²", "62 W m⁻²", "120 W m⁻²"], 1,
    "Intensity = power ÷ area = 60 ÷ 2.0 = 30 W m⁻²."],
  ["A point source emits 100 W uniformly in all directions. What is the intensity 5.0 m away?",
    ["0.064 W m⁻²", "0.32 W m⁻²", "1.3 W m⁻²", "4.0 W m⁻²"], 1,
    "The power spreads over a sphere of area 4πr²: I = 100 ÷ (4π × 5.0²) = 0.32 W m⁻². Using πr² gives 1.3 W m⁻²."],
  ["The amplitude of a wave doubles. What happens to its intensity?",
    ["It doubles", "It is multiplied by 4", "It halves", "It stays the same"], 1,
    "Intensity is proportional to amplitude squared, so 2² = 4 times the intensity."]);

M("ph-wave.5",
  ["Light in air hits glass (n = 1.50) at an angle of incidence of 40°. What is the angle of refraction?",
    ["25.4°", "26.7°", "60.0°", "74.6°"], 0,
    "n₁ sin θ₁ = n₂ sin θ₂: sin θ₂ = sin 40° ÷ 1.50 = 0.429, so θ₂ = 25.4°. Dividing the angle itself by 1.50 gives 26.7°, which is wrong."],
  ["What is the speed of light in glass of refractive index 1.50? (c = 3.00 × 10⁸ m s⁻¹)",
    ["2.00 × 10⁸ m s⁻¹", "4.50 × 10⁸ m s⁻¹", "3.00 × 10⁸ m s⁻¹", "1.50 × 10⁸ m s⁻¹"], 0,
    "n = c ÷ v, so v = c ÷ n = 3.00 × 10⁸ ÷ 1.50 = 2.00 × 10⁸ m s⁻¹. Light always travels slower in a material than in a vacuum."],
  ["Which conditions are needed for total internal reflection?",
    ["Light goes into a denser medium at any angle", "Light travels towards a medium of lower refractive index, at an angle greater than the critical angle", "Light hits a mirror", "The angle of incidence is less than the critical angle"], 1,
    "TIR happens only when light tries to pass into a medium where it would speed up, and the angle of incidence exceeds the critical angle."],
  ["Light travels from glass (n = 1.50) into water (n = 1.33). What is the critical angle?",
    ["27.5°", "41.8°", "48.8°", "62.5°"], 3,
    "sin C = n₂ ÷ n₁ = 1.33 ÷ 1.50 = 0.887, so C = 62.5°. 41.8° is the critical angle for glass to air."]);

M("ph-wave.6",
  ["Unpolarised light passes through two polarising filters whose transmission axes are at 90° to each other. What comes out?",
    ["All the light", "Half the light", "No light", "Light of a different colour"], 2,
    "The first filter lets through light oscillating in one plane. The second filter only passes oscillations at 90° to that, so the light is blocked."],
  ["Why do polarising sunglasses reduce glare from the surface of water?",
    ["They make the light dimmer evenly", "Light reflected from water is partly plane-polarised, and the lenses block that plane", "They change the wavelength", "They absorb infrared radiation"], 1,
    "Reflected light is mostly polarised horizontally. Lenses with a vertical transmission axis absorb much of it, cutting glare."]);

M("ph-wave.7",
  ["Light of wavelength 600 nm is shone on a grating with 300 lines per mm. At what angle is the first-order maximum?",
    ["0.18°", "5.2°", "10.4°", "21.1°"], 2,
    "d = 1 ÷ 300 mm = 3.33 × 10⁻⁶ m. sin θ = λ ÷ d = 6.00 × 10⁻⁷ ÷ 3.33 × 10⁻⁶ = 0.180, so θ = 10.4°. 21.1° is the second order."],
  ["For the same grating and light (d = 3.33 × 10⁻⁶ m, λ = 600 nm), what is the highest order that can be seen?",
    ["2", "5", "6", "11"], 1,
    "sin θ cannot exceed 1, so n ≤ d ÷ λ = 5.55. The highest whole number is 5. Counting both sides and the centre would give 11 maxima."],
  ["Why does a diffraction grating give sharper, brighter maxima than a double slit?",
    ["It uses brighter light", "Light from many slits interferes, so the maxima are narrow and bright", "It has wider slits", "It produces a single beam"], 1,
    "With hundreds of slits, constructive interference happens only at very precise angles, so maxima are sharp and well separated, which helps accurate measurement."]);

M("ph-wave.8",
  ["What is the de Broglie wavelength of an electron moving at 2.0 × 10⁶ m s⁻¹? (h = 6.63 × 10⁻³⁴ J s, mₑ = 9.11 × 10⁻³¹ kg)",
    ["1.8 × 10⁻¹⁰ m", "3.6 × 10⁻¹⁰ m", "7.3 × 10⁻¹⁰ m", "3.6 × 10⁻⁴ m"], 1,
    "λ = h ÷ mv = 6.63 × 10⁻³⁴ ÷ (9.11 × 10⁻³¹ × 2.0 × 10⁶) = 3.6 × 10⁻¹⁰ m, similar to the spacing of atoms, which is why crystals diffract electrons."],
  ["What does electron diffraction show?",
    ["Electrons have charge", "Electrons can behave as waves", "Electrons have mass", "Electrons travel at the speed of light"], 1,
    "Rings like those from light passing through a grating can only be explained if electrons have a wavelength. This is wave–particle duality."],
  ["Why is a thin layer of graphite used as the target in an electron diffraction tube?",
    ["Graphite is a good conductor", "The spacing between its atoms is similar to the electrons' de Broglie wavelength", "Graphite glows when hit by electrons", "Graphite absorbs X-rays"], 1,
    "Diffraction is only significant when the gap is similar in size to the wavelength. Atomic spacings in graphite (about 10⁻¹⁰ m) match the wavelength of electrons accelerated through a few kV."]);

M("ph-wave.9",
  ["An ultrasound pulse travels at 1500 m s⁻¹ in tissue. Its echo returns after 1.0 × 10⁻⁴ s. How deep is the boundary?",
    ["0.0375 m", "0.075 m", "0.15 m", "7.5 m"], 1,
    "The pulse goes there and back: distance = vt ÷ 2 = 1500 × 1.0 × 10⁻⁴ ÷ 2 = 0.075 m. Forgetting to halve gives 0.15 m."],
  ["Why are short pulses used in ultrasound imaging?",
    ["To make the sound louder", "So echoes from boundaries close together do not overlap, giving better resolution", "To increase the speed", "To reduce the frequency"], 1,
    "If a pulse is long, the echo from one boundary is still arriving when the next begins, so the two cannot be told apart."]);

M("ph-wave.10",
  ["What is the energy of a photon of wavelength 500 nm? (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹)",
    ["3.98 × 10⁻¹⁹ J", "2.49 × 10⁻¹⁹ J", "3.32 × 10⁻⁴⁰ J", "1.33 × 10⁻²⁷ J"], 0,
    "E = hc ÷ λ = 6.63 × 10⁻³⁴ × 3.00 × 10⁸ ÷ 5.00 × 10⁻⁷ = 3.98 × 10⁻¹⁹ J, which is 2.49 eV."],
  ["What is 3.2 × 10⁻¹⁹ J in electronvolts?",
    ["0.50 eV", "2.0 eV", "3.2 eV", "5.1 × 10⁻³⁸ eV"], 1,
    "1 eV = 1.60 × 10⁻¹⁹ J, so 3.2 × 10⁻¹⁹ ÷ 1.60 × 10⁻¹⁹ = 2.0 eV. Multiplying gives the 10⁻³⁸ answer."],
  ["What is the frequency of a photon of energy 10 eV?",
    ["2.4 × 10⁻¹⁵ Hz", "1.6 × 10⁻¹⁸ Hz", "2.4 × 10¹⁵ Hz", "1.5 × 10³⁴ Hz"], 2,
    "E = 10 × 1.60 × 10⁻¹⁹ = 1.60 × 10⁻¹⁸ J. f = E ÷ h = 1.60 × 10⁻¹⁸ ÷ 6.63 × 10⁻³⁴ = 2.4 × 10¹⁵ Hz, in the ultraviolet."]);

M("ph-wave.11",
  ["A metal has a work function of 2.3 eV. Photons of energy 3.0 eV fall on it. What is the maximum kinetic energy of the emitted electrons?",
    ["0.7 eV", "1.3 eV", "2.3 eV", "5.3 eV"], 0,
    "hf = φ + Ek(max), so Ek(max) = 3.0 − 2.3 = 0.7 eV. Some electrons have less, because they lose energy before leaving the surface."],
  ["What is the threshold frequency for a metal with a work function of 4.0 eV?",
    ["2.4 × 10¹⁴ Hz", "6.0 × 10¹⁴ Hz", "9.7 × 10¹⁴ Hz", "1.0 × 10⁻¹⁵ Hz"], 2,
    "f₀ = φ ÷ h = (4.0 × 1.60 × 10⁻¹⁹) ÷ 6.63 × 10⁻³⁴ = 9.7 × 10¹⁴ Hz. Remember to convert eV to J first."],
  ["Which observation of the photoelectric effect cannot be explained by the wave theory of light?",
    ["Electrons are emitted", "Below the threshold frequency no electrons are emitted, however intense the light", "Brighter light gives more electrons", "Light is diffracted"], 1,
    "In wave theory, enough energy would build up eventually at any frequency. The photon model explains it: one photon gives its energy to one electron, and it must exceed φ."],
  ["The frequency of light on a metal (above the threshold) is increased, keeping the intensity the same. What happens?",
    ["More electrons are emitted with the same energy", "The maximum kinetic energy of the electrons increases", "No electrons are emitted", "The work function increases"], 1,
    "Each photon has more energy, so Ek(max) = hf − φ increases. The work function is a property of the metal and does not change."]);

M("ph-wave.12",
  ["An electron falls from the −3.4 eV level to the −13.6 eV level. What is the wavelength of the photon emitted? (hc = 1.99 × 10⁻²⁵ J m)",
    ["91 nm", "122 nm", "365 nm", "1220 nm"], 1,
    "ΔE = 13.6 − 3.4 = 10.2 eV = 1.63 × 10⁻¹⁸ J. λ = hc ÷ ΔE = 1.99 × 10⁻²⁵ ÷ 1.63 × 10⁻¹⁸ = 1.22 × 10⁻⁷ m = 122 nm, in the ultraviolet."],
  ["Why does a gas give a line spectrum rather than a continuous one?",
    ["The gas is hot", "Electrons in atoms can only have certain discrete energy levels, so only certain photon energies are emitted", "Light is diffracted by the atoms", "Photons have no mass"], 1,
    "Each line corresponds to a transition between two energy levels, ΔE = hf. Different elements have different levels, so different line patterns."]);

M("ph-elec.0",
  ["A current of 3.0 A flows for 2.0 minutes. How much charge passes?",
    ["1.5 C", "6.0 C", "40 C", "360 C"], 3,
    "Q = It = 3.0 × 120 = 360 C. Time must be in seconds; using 2.0 gives 6.0 C."],
  ["5.0 C of charge passes through a component with a p.d. of 12 V across it. How much energy is transferred?",
    ["0.42 J", "2.4 J", "17 J", "60 J"], 3,
    "V = W ÷ Q, so W = VQ = 12 × 5.0 = 60 J. Dividing instead of multiplying gives 0.42 J or 2.4 J."]);

M("ph-elec.1",
  ["A component has a p.d. of 6.0 V across it and a current of 0.25 A through it. What is its resistance?",
    ["0.042 Ω", "1.5 Ω", "6.25 Ω", "24 Ω"], 3,
    "R = V ÷ I = 6.0 ÷ 0.25 = 24 Ω. Multiplying V by I gives 1.5, which is the power in watts."],
  ["Which describes the I–V characteristic of a silicon diode?",
    ["A straight line through the origin", "Almost no current in reverse; in the forward direction, current rises steeply above about 0.6 V", "Current in both directions equally", "A curve with decreasing gradient"], 1,
    "A diode conducts in one direction only, once the forward p.d. passes its threshold. A filament lamp gives a curve with decreasing gradient."]);

M("ph-elec.2",
  ["A 4.0 Ω and a 6.0 Ω resistor are connected in series to a 10 V supply. What is the p.d. across the 6.0 Ω resistor?",
    ["1.0 V", "4.0 V", "6.0 V", "10 V"], 2,
    "Total resistance 10 Ω, so I = 1.0 A. V = IR = 1.0 × 6.0 = 6.0 V. In series the p.d. is shared in the ratio of the resistances."],
  ["Three 6.0 Ω resistors are connected in parallel. What is the total resistance?",
    ["0.50 Ω", "2.0 Ω", "3.0 Ω", "18 Ω"], 1,
    "1/R = 1/6 + 1/6 + 1/6 = 3/6, so R = 2.0 Ω. 0.50 Ω is 1/R, not R; 18 Ω is the series value."],
  ["Kirchhoff's first law (current at a junction) follows from the conservation of which quantity?",
    ["Energy", "Charge", "Momentum", "Mass"], 1,
    "Charge cannot build up at a junction, so current in equals current out. Kirchhoff's second law (p.d. round a loop) comes from conservation of energy."]);

M("ph-elec.3",
  ["A 2.0 kW kettle is switched on for 3.0 minutes. How much energy does it transfer?",
    ["666 J", "6000 J", "120 000 J", "360 000 J"], 3,
    "E = Pt = 2000 × 180 = 360 000 J. Using minutes instead of seconds gives 6000 J."],
  ["A 230 V lamp is rated at 60 W. What current does it draw?",
    ["0.0043 A", "0.26 A", "3.8 A", "13 800 A"], 1,
    "P = IV, so I = P ÷ V = 60 ÷ 230 = 0.26 A."]);

M("ph-elec.4",
  ["A wire is 2.0 m long with a cross-sectional area of 1.0 × 10⁻⁷ m². Its resistivity is 5.0 × 10⁻⁷ Ω m. What is its resistance?",
    ["0.10 Ω", "2.5 Ω", "10 Ω", "1.0 × 10⁻¹³ Ω"], 2,
    "R = ρL ÷ A = 5.0 × 10⁻⁷ × 2.0 ÷ 1.0 × 10⁻⁷ = 10 Ω."],
  ["A wire is stretched to twice its original length. Its volume stays the same. What happens to its resistance?",
    ["It doubles", "It is multiplied by 4", "It halves", "It stays the same"], 1,
    "The length doubles and, with constant volume, the area halves. R = ρL ÷ A, so R increases by 2 × 2 = 4."],
  ["In core practical 7, why is the diameter of the wire measured at several points?",
    ["To heat the wire", "The wire may not be uniform, so a mean diameter is more representative", "To find its length", "To change its resistance"], 1,
    "A micrometer reading at several points, in different directions, gives a mean that allows for any variation in thickness. The area depends on the diameter squared, so errors matter."]);

M("ph-elec.5",
  ["A copper wire of cross-sectional area 1.0 × 10⁻⁶ m² carries 2.0 A. n = 8.5 × 10²⁸ m⁻³. What is the drift velocity of the electrons?",
    ["1.5 × 10⁻¹⁰ m s⁻¹", "1.5 × 10⁻⁴ m s⁻¹", "0.015 m s⁻¹", "6.8 × 10³ m s⁻¹"], 1,
    "v = I ÷ nqA = 2.0 ÷ (8.5 × 10²⁸ × 1.60 × 10⁻¹⁹ × 1.0 × 10⁻⁶) = 1.5 × 10⁻⁴ m s⁻¹, a fraction of a millimetre per second."],
  ["The same current flows through a thick part and a thin part of a wire. Where is the drift velocity greater?",
    ["In the thick part", "In the thin part", "It is the same in both", "There is no drift in the thin part"], 1,
    "I = nqvA is the same in both parts. With a smaller A in the thin part, v must be larger."]);

M("ph-elec.6",
  ["A 12 V supply is connected across a 2.0 kΩ resistor and a 4.0 kΩ resistor in series. What is the output p.d. across the 4.0 kΩ resistor?",
    ["3.0 V", "4.0 V", "6.0 V", "8.0 V"], 3,
    "Vout = Vin × R₂ ÷ (R₁ + R₂) = 12 × 4.0 ÷ 6.0 = 8.0 V. The larger resistor gets the larger share."],
  ["An LDR is the lower resistor of a potential divider, and the output is taken across it. The light gets brighter. What happens to the output p.d.?",
    ["It increases", "It decreases", "It stays the same", "It becomes negative"], 1,
    "In brighter light the LDR's resistance falls, so it takes a smaller share of the supply p.d. Swapping the LDR to the top position reverses this."]);

M("ph-elec.7",
  ["A cell of e.m.f. 6.0 V and internal resistance 0.50 Ω is connected to a 2.5 Ω resistor. What is the terminal p.d.?",
    ["1.0 V", "4.8 V", "5.0 V", "6.0 V"], 2,
    "I = ε ÷ (R + r) = 6.0 ÷ 3.0 = 2.0 A. Terminal p.d. = IR = 2.0 × 2.5 = 5.0 V; the other 1.0 V is lost inside the cell."],
  ["A battery with internal resistance 0.40 Ω supplies 1.5 A. What are the 'lost volts'?",
    ["0.27 V", "0.60 V", "1.9 V", "3.75 V"], 1,
    "Lost volts = Ir = 1.5 × 0.40 = 0.60 V. This energy per coulomb is transferred to thermal energy inside the battery."],
  ["A 9.0 V battery has a terminal p.d. of 8.4 V when supplying 0.30 A. What is its internal resistance?",
    ["0.18 Ω", "2.0 Ω", "28 Ω", "30 Ω"], 1,
    "Lost volts = 9.0 − 8.4 = 0.6 V. r = 0.6 ÷ 0.30 = 2.0 Ω. 28 Ω is the external resistance, 8.4 ÷ 0.30."],
  ["Why is the terminal p.d. of a cell less than its e.m.f. when a current flows?",
    ["Some charge is destroyed", "Some energy per coulomb is transferred in the cell's internal resistance", "The e.m.f. falls instantly", "The current flows backwards"], 1,
    "The e.m.f. is the energy given to each coulomb. Part of it is used inside the cell, leaving less for the external circuit."]);

M("ph-elec.8",
  ["The temperature of an NTC thermistor rises. What happens to its resistance and why?",
    ["It rises, because the ions vibrate more", "It falls, because more charge carriers are released", "It stays the same", "It rises, because fewer electrons are free"], 1,
    "In a semiconductor, heating frees many more charge carriers. This effect outweighs the increase in lattice vibrations, so resistance falls."],
  ["Why does the resistance of an LDR fall as light intensity increases?",
    ["The LDR gets colder", "Photons give electrons enough energy to become free, increasing the number of charge carriers", "The LDR gets longer", "Light reduces the current"], 1,
    "More light means more photons releasing electrons, so n in I = nqvA increases and the same p.d. drives a bigger current."],
  ["A pure semiconductor is heated. Which change mainly explains why its resistance decreases?",
    ["The drift velocity falls", "The number density of charge carriers increases greatly", "The lattice vibrations stop", "The length increases"], 1,
    "More electrons gain enough energy to become free. Lattice vibrations still increase, but the rise in carrier density is much larger."]);

/* ---------- Unit 4: further mechanics, fields and particles ---------- */
M("ph-fmech.0",
  ["A 0.20 kg ball hits a wall at 10 m s⁻¹ and rebounds at 8.0 m s⁻¹. What is the size of its change in momentum?",
    ["0.40 kg m s⁻¹", "2.0 kg m s⁻¹", "3.6 kg m s⁻¹", "36 kg m s⁻¹"], 2,
    "Taking the rebound direction as positive: Δp = 0.20 × 8.0 − 0.20 × (−10) = 3.6 kg m s⁻¹. Ignoring the change of direction gives 0.40."],
  ["In a crash, a car's momentum changes by 30 000 kg m s⁻¹ in 0.10 s. What is the average force on it?",
    ["300 N", "3000 N", "3.0 × 10⁵ N", "4.5 × 10⁶ N"], 2,
    "F = Δp ÷ Δt = 30 000 ÷ 0.10 = 3.0 × 10⁵ N. Force is the rate of change of momentum."],
  ["How do crumple zones reduce the force on passengers in a crash?",
    ["They reduce the change in momentum", "They increase the time over which the momentum changes", "They increase the car's mass", "They stop the car moving"], 1,
    "The change in momentum is fixed by the speed and mass. Spreading it over a longer time makes F = Δp ÷ Δt smaller."]);

M("ph-fmech.1",
  ["How is momentum conserved in a collision in two dimensions?",
    ["Only the total speed is conserved", "The components of momentum in two perpendicular directions are each conserved", "Only the vertical component is conserved", "Kinetic energy is conserved instead"], 1,
    "Momentum is a vector. Resolving into, for example, x and y components, the total in each direction is the same before and after."],
  ["An object at rest explodes into three pieces. Two have momenta of 3.0 N s east and 4.0 N s north. What is the size of the third piece's momentum?",
    ["0", "1.0 N s", "5.0 N s", "7.0 N s"], 2,
    "Total momentum stays zero, so the third piece must cancel the vector sum of the other two: √(3.0² + 4.0²) = 5.0 N s, directed south-west of the start."],
  ["In core practical 10, why should the colliding objects move on a nearly frictionless surface?",
    ["To make them faster", "So no significant external force acts, and momentum is conserved", "So they bounce more", "To make the video clearer"], 1,
    "Conservation of momentum only applies when no resultant external force acts. Friction would remove momentum from the system."]);

M("ph-fmech.2",
  ["What is conserved in a perfectly elastic collision?",
    ["Momentum only", "Kinetic energy only", "Both momentum and kinetic energy", "Neither"], 2,
    "Momentum is conserved in every collision. In an elastic collision the total kinetic energy is also the same afterwards."],
  ["A 1.0 kg trolley at 4.0 m s⁻¹ hits a stationary 1.0 kg trolley and they stick together. How much kinetic energy is lost?",
    ["0 J", "2.0 J", "4.0 J", "8.0 J"], 2,
    "After: v = 4.0 ÷ 2 = 2.0 m s⁻¹. KE before = ½ × 1.0 × 16 = 8.0 J; after = ½ × 2.0 × 4.0 = 4.0 J. So 4.0 J is lost, mostly as heat and sound."],
  ["A 3.0 kg object has a momentum of 6.0 kg m s⁻¹. What is its kinetic energy?",
    ["1.0 J", "6.0 J", "12 J", "18 J"], 1,
    "Ek = p² ÷ 2m = 36 ÷ 6.0 = 6.0 J. Check: v = 2.0 m s⁻¹ and ½ × 3.0 × 2.0² = 6.0 J."]);

M("ph-fmech.3",
  ["A wheel turns at 1200 revolutions per minute. What is its angular velocity?",
    ["20 rad s⁻¹", "40 rad s⁻¹", "126 rad s⁻¹", "7540 rad s⁻¹"], 2,
    "1200 ÷ 60 = 20 revolutions per second. ω = 2πf = 2π × 20 = 126 rad s⁻¹. 7540 forgets to convert from minutes."],
  ["What is 90° in radians?",
    ["π/4", "π/2", "π", "2π"], 1,
    "360° = 2π rad, so 90° = 2π ÷ 4 = π/2 rad, about 1.57 rad."]);

M("ph-fmech.4",
  ["A 0.50 kg mass moves at 4.0 m s⁻¹ in a circle of radius 2.0 m. What is the centripetal force?",
    ["1.0 N", "4.0 N", "8.0 N", "16 N"], 1,
    "F = mv² ÷ r = 0.50 × 16 ÷ 2.0 = 4.0 N. Forgetting to square v gives 1.0 N."],
  ["An object moves in a circle of fixed radius. Its speed doubles. What happens to the centripetal force needed?",
    ["It doubles", "It is multiplied by 4", "It halves", "It is unchanged"], 1,
    "F = mv² ÷ r, so doubling v multiplies F by 2² = 4. This is why high speeds on tight bends are dangerous."],
  ["A car goes round a flat bend at steady speed. What provides the centripetal force?",
    ["The engine", "Friction between the tyres and the road", "The car's weight", "Air resistance"], 1,
    "Friction acts sideways on the tyres towards the centre of the bend. On ice there is too little friction, so the car cannot follow the curve."],
  ["An object moves in a circle of radius 0.50 m with angular velocity 3.0 rad s⁻¹. What is its centripetal acceleration?",
    ["1.5 m s⁻²", "4.5 m s⁻²", "6.0 m s⁻²", "18 m s⁻²"], 1,
    "a = ω²r = 3.0² × 0.50 = 4.5 m s⁻². 1.5 m s⁻² is ωr, the speed."]);

M("ph-field.0",
  ["What is the electric field strength 0.10 m from a 2.0 nC point charge? (k = 8.99 × 10⁹ N m² C⁻²)",
    ["1.8 × 10² N C⁻¹", "1.8 × 10³ N C⁻¹", "1.8 × 10⁴ N C⁻¹", "1.8 × 10⁻⁶ N C⁻¹"], 1,
    "E = kQ ÷ r² = 8.99 × 10⁹ × 2.0 × 10⁻⁹ ÷ 0.010 = 1.8 × 10³ N C⁻¹. Forgetting to square r gives 1.8 × 10²."],
  ["A 3.0 μC charge is in a field of strength 5000 N C⁻¹. What force acts on it?",
    ["6.0 × 10⁻¹⁰ N", "0.015 N", "15 N", "1.7 × 10⁹ N"], 1,
    "F = EQ = 5000 × 3.0 × 10⁻⁶ = 0.015 N. Remember μ means 10⁻⁶."],
  ["What is the force between charges of +1.0 μC and +2.0 μC, 0.30 m apart? (k = 8.99 × 10⁹ N m² C⁻²)",
    ["0.060 N", "0.20 N", "0.67 N", "2.0 × 10⁻¹² N"], 1,
    "F = kQ₁Q₂ ÷ r² = 8.99 × 10⁹ × 2.0 × 10⁻¹² ÷ 0.090 = 0.20 N, repulsive. Forgetting to square r gives 0.060 N."],
  ["What does the direction of an electric field line show?",
    ["The direction a negative charge would move", "The direction of the force on a positive charge", "The direction of the current", "The direction of the potential"], 1,
    "Field lines point away from positive charges and towards negative ones, showing the force on a small positive test charge."]);

M("ph-field.1",
  ["Two parallel plates 2.0 cm apart have a p.d. of 400 V between them. What is the field strength between them?",
    ["8.0 V m⁻¹", "200 V m⁻¹", "800 V m⁻¹", "2.0 × 10⁴ V m⁻¹"], 3,
    "E = V ÷ d = 400 ÷ 0.020 = 2.0 × 10⁴ V m⁻¹. Using 2.0 cm without converting gives 200."],
  ["An electron is accelerated through a p.d. of 500 V. How much kinetic energy does it gain?",
    ["3.2 × 10⁻²² J", "8.0 × 10⁻¹⁷ J", "500 J", "3.1 × 10²¹ J"], 1,
    "W = QV = 1.60 × 10⁻¹⁹ × 500 = 8.0 × 10⁻¹⁷ J, which is 500 eV."],
  ["What is the electric potential 0.20 m from a +4.0 nC point charge? (k = 8.99 × 10⁹ N m² C⁻²)",
    ["0.72 V", "36 V", "180 V", "900 V"], 2,
    "V = kQ ÷ r = 8.99 × 10⁹ × 4.0 × 10⁻⁹ ÷ 0.20 = 180 V. Using r² gives 900 V, which is the field strength formula."],
  ["Equipotentials 10 V apart are 2.0 mm apart in a uniform field. What is the field strength?",
    ["5.0 V m⁻¹", "20 V m⁻¹", "0.020 V m⁻¹", "5000 V m⁻¹"], 3,
    "Field strength equals the potential gradient: E = ΔV ÷ Δd = 10 ÷ 2.0 × 10⁻³ = 5000 V m⁻¹."]);

M("ph-field.2",
  ["A capacitor stores 6.0 × 10⁻⁴ C when the p.d. across it is 12 V. What is its capacitance?",
    ["0.50 μF", "50 μF", "7.2 mF", "2.0 × 10⁴ F"], 1,
    "C = Q ÷ V = 6.0 × 10⁻⁴ ÷ 12 = 5.0 × 10⁻⁵ F = 50 μF."],
  ["How much energy is stored in a 100 μF capacitor charged to 20 V?",
    ["1.0 × 10⁻³ J", "2.0 × 10⁻³ J", "0.020 J", "0.040 J"], 2,
    "W = ½CV² = ½ × 100 × 10⁻⁶ × 20² = 0.020 J. Forgetting the ½ gives 0.040 J."]);

M("ph-field.3",
  ["What is the time constant of a 470 μF capacitor discharging through a 2.0 kΩ resistor?",
    ["0.24 s", "0.94 s", "940 s", "4.3 × 10⁻⁶ s"], 1,
    "τ = RC = 2000 × 470 × 10⁻⁶ = 0.94 s. After one time constant, the charge has fallen to 37% of its starting value."],
  ["A capacitor discharges through a resistor. What fraction of the original p.d. remains after two time constants?",
    ["0.135", "0.25", "0.37", "0.50"], 0,
    "V = V₀e^(−t/RC) = V₀e⁻² = 0.135 V₀. It is not 0.25: the decay is exponential, not halving each time constant."],
  ["A capacitor discharges with RC = 10 s. How long does the p.d. take to fall to half its starting value?",
    ["5.0 s", "6.9 s", "10 s", "14 s"], 1,
    "Half-life t½ = RC ln 2 = 10 × 0.693 = 6.9 s."],
  ["Why does the current fall as a capacitor discharges through a resistor?",
    ["The resistance increases", "As charge leaves, the p.d. across the capacitor falls, so I = V ÷ R falls", "The capacitance falls", "Electrons are destroyed"], 1,
    "The rate of discharge is proportional to the charge left, which is what gives the exponential decay."]);

M("ph-field.4",
  ["A uniform field of 0.50 T passes at right angles through an area of 0.020 m². What is the magnetic flux?",
    ["0.010 Wb", "0.040 Wb", "1.0 Wb", "25 Wb"], 0,
    "Φ = BA = 0.50 × 0.020 = 0.010 Wb. Flux is greatest when the field is perpendicular to the area."],
  ["A 200-turn coil of area 0.010 m² is perpendicular to a 0.10 T field. What is the flux linkage?",
    ["0.0010 Wb turns", "0.20 Wb turns", "20 Wb turns", "2000 Wb turns"], 1,
    "Flux linkage = NΦ = NBA = 200 × 0.10 × 0.010 = 0.20 Wb turns."]);

M("ph-field.5",
  ["A 0.50 m wire carries 3.0 A at right angles to a 0.20 T magnetic field. What force acts on it?",
    ["0.075 N", "0.30 N", "3.3 N", "30 N"], 1,
    "F = BIl = 0.20 × 3.0 × 0.50 = 0.30 N. The force is perpendicular to both the wire and the field."],
  ["An electron moves at 2.0 × 10⁶ m s⁻¹ at right angles to a 0.10 T field. What force acts on it?",
    ["3.2 × 10⁻²⁰ N", "3.2 × 10⁻¹⁴ N", "2.0 × 10⁵ N", "1.6 × 10⁻²⁰ N"], 1,
    "F = Bqv = 0.10 × 1.60 × 10⁻¹⁹ × 2.0 × 10⁶ = 3.2 × 10⁻¹⁴ N. The force is always perpendicular to the velocity, so it moves in a circle."],
  ["In Fleming's left-hand rule, what does the second finger show?",
    ["The force", "The magnetic field", "The conventional current", "The motion of electrons"], 2,
    "First finger: field. Second finger: current (conventional, positive to negative). Thumb: force (motion). For electrons, point the second finger opposite to their motion."]);

M("ph-field.6",
  ["The flux linkage through a coil falls steadily from 0.40 Wb turns to zero in 0.20 s. What e.m.f. is induced?",
    ["0.080 V", "0.50 V", "2.0 V", "8.0 V"], 2,
    "Faraday's law: ε = Δ(NΦ) ÷ Δt = 0.40 ÷ 0.20 = 2.0 V. Multiplying gives 0.080 V."],
  ["What does Lenz's law state?",
    ["The induced e.m.f. equals the rate of change of flux linkage", "The induced current flows in a direction that opposes the change producing it", "Current always flows clockwise", "Flux is always conserved"], 1,
    "Lenz's law gives the direction, the minus sign in ε = −d(NΦ)/dt. It follows from conservation of energy: work must be done to induce a current."],
  ["A magnet falls through a coil connected to a data logger. Why is the second e.m.f. peak bigger than the first and in the opposite direction?",
    ["The magnet slows down", "The magnet is moving faster as it leaves, and the flux linkage is decreasing instead of increasing", "The coil heats up", "The magnet reverses"], 1,
    "A faster change in flux gives a larger e.m.f., and entering increases the flux linkage while leaving decreases it, so the signs are opposite."],
  ["A magnet is pushed into a coil twice as fast. What happens to the induced e.m.f.?",
    ["It halves", "It doubles", "It is unchanged", "It is multiplied by 4"], 1,
    "The same change in flux linkage happens in half the time, so the rate of change, and so the e.m.f., doubles."]);

M("ph-part.0",
  ["In alpha scattering, most alpha particles passed straight through the gold foil. What did this show?",
    ["The nucleus is positive", "Most of the atom is empty space", "Electrons are negative", "Gold is very dense"], 1,
    "Only a tiny fraction were deflected, so the nucleus must be very small compared with the atom. Large deflections showed it is positive and contains most of the mass."],
  ["A nucleus has 26 protons and 30 neutrons. What is its nucleon number?",
    ["26", "30", "56", "82"], 2,
    "Nucleon number = protons + neutrons = 26 + 30 = 56. This is iron-56."]);

M("ph-part.1",
  ["Why do the drift tubes in a linear accelerator get longer along the accelerator?",
    ["To slow the particles", "The particles speed up, so they travel further during each half-cycle of the alternating p.d.", "To save material", "To bend the particles"], 1,
    "The particles are accelerated in each gap. Inside the tubes there is no field. Longer tubes keep the time spent in each tube equal to half the a.c. period."],
  ["What is thermionic emission?",
    ["Emission of light from a hot gas", "Emission of electrons from a heated metal surface", "Emission of protons from a nucleus", "Absorption of heat by a metal"], 1,
    "Heating gives some free electrons enough energy to escape the metal. An electric field then accelerates them, as in an electron gun."],
  ["Why do neutral particles leave no track in a bubble chamber?",
    ["They move too fast", "They do not ionise the liquid along their path", "They are too heavy", "They are absorbed immediately"], 1,
    "Tracks form where ions are made. Neutral particles can be detected only when they decay or interact to produce charged particles, which appear as tracks starting from nowhere."]);

M("ph-part.2",
  ["A proton moves at 3.0 × 10⁶ m s⁻¹ at right angles to a 0.50 T field. What is the radius of its path? (mₚ = 1.67 × 10⁻²⁷ kg)",
    ["6.3 × 10⁻⁴ m", "0.016 m", "0.063 m", "16 m"], 2,
    "r = p ÷ BQ = (1.67 × 10⁻²⁷ × 3.0 × 10⁶) ÷ (0.50 × 1.60 × 10⁻¹⁹) = 0.063 m."],
  ["In a detector with a magnetic field, a particle's track spirals inwards. Why?",
    ["Its charge is increasing", "It is losing kinetic energy, so its momentum and radius decrease", "The field gets weaker", "It is gaining mass"], 1,
    "r = p ÷ BQ. As the particle ionises the material, it loses energy and slows, so the radius of curvature shrinks."],
  ["Two particles with the same momentum curve with the same radius but in opposite directions in a magnetic field. What can you conclude?",
    ["They have the same charge", "They have charges of the same size but opposite sign", "They are both neutral", "They have different masses"], 1,
    "Same p and same r means the same size of charge. The opposite curvature shows opposite signs, as for an electron and a positron."]);

M("ph-part.3",
  ["What is the energy equivalent of a mass of 1.0 × 10⁻³⁰ kg? (c = 3.0 × 10⁸ m s⁻¹)",
    ["3.0 × 10⁻²² J", "9.0 × 10⁻¹⁴ J", "9.0 × 10⁻³⁰ J", "3.3 × 10⁻⁴⁷ J"], 1,
    "E = c²Δm = (3.0 × 10⁸)² × 1.0 × 10⁻³⁰ = 9.0 × 10⁻¹⁴ J. Using c instead of c² gives 3.0 × 10⁻²²."],
  ["What is 1 GeV in joules?",
    ["1.6 × 10⁻¹⁹ J", "1.6 × 10⁻¹⁰ J", "1.6 × 10⁻²⁸ J", "6.25 × 10⁸ J"], 1,
    "1 eV = 1.60 × 10⁻¹⁹ J and 1 GeV = 10⁹ eV, so 1 GeV = 1.60 × 10⁻¹⁰ J."],
  ["Muons made high in the atmosphere reach the ground in large numbers, even though their half-life seems too short. Why?",
    ["They travel faster than light", "At speeds close to c their lifetime, measured from the ground, is much longer (time dilation)", "They are made near the ground", "Their half-life is longer in air"], 1,
    "A moving particle's lifetime measured in our frame is longer than its lifetime at rest. Particle accelerators allow for this in the same way."]);

M("ph-part.4",
  ["What is the quark composition of a proton?",
    ["uud", "udd", "uuu", "u and anti-d"], 0,
    "Charges: +⅔ + ⅔ − ⅓ = +1. A neutron is udd (total 0). A quark–antiquark pair would be a meson."],
  ["What is a meson made of?",
    ["Three quarks", "A quark and an antiquark", "Two leptons", "Three antiquarks"], 1,
    "Hadrons are made of quarks: baryons have three quarks, mesons have one quark and one antiquark. Leptons, such as electrons, are not made of quarks."]);

M("ph-part.5",
  ["Which equation obeys conservation of charge, baryon number and lepton number?",
    ["n → p + e⁻ + ν̄ₑ", "p → n + e⁻", "n → p + e⁺", "p + p → p + n"], 0,
    "Charge: 0 = +1 − 1 + 0. Baryon number: 1 = 1. Lepton number: 0 = +1 − 1. Each other option fails on charge."],
  ["What is the lepton number of an electron antineutrino?",
    ["+1", "0", "−1", "+⅓"], 2,
    "Leptons have lepton number +1 and antileptons −1. That is why β⁻ decay must produce an antineutrino alongside the electron."]);

/* ---------- Unit 5: thermodynamics, nuclear, oscillations and astrophysics ---------- */
M("ph-therm.0",
  ["How much energy is needed to raise the temperature of 2.0 kg of water by 15 K? (c = 4200 J kg⁻¹ K⁻¹)",
    ["30 J", "560 J", "8400 J", "126 000 J"], 3,
    "ΔE = mcΔθ = 2.0 × 4200 × 15 = 126 000 J. Leaving out Δθ gives 8400 J."],
  ["How much energy is needed to melt 0.50 kg of ice at 0 °C? (L = 3.34 × 10⁵ J kg⁻¹)",
    ["1.5 × 10⁻⁶ J", "1.67 × 10⁵ J", "3.34 × 10⁵ J", "6.68 × 10⁵ J"], 1,
    "ΔE = mL = 0.50 × 3.34 × 10⁵ = 1.67 × 10⁵ J. Dividing by the mass gives 6.68 × 10⁵ J."],
  ["Why does the temperature of ice stay at 0 °C while it melts, even though it is being heated?",
    ["The energy is lost to the surroundings", "The energy breaks bonds between molecules, increasing their potential energy, not their kinetic energy", "The ice is too cold to heat", "The thermometer stops working"], 1,
    "Temperature depends on the mean kinetic energy of the molecules. During a change of state the energy goes into overcoming the forces between them."],
  ["A 50 W heater runs for 300 s and raises the temperature of a 1.0 kg metal block by 15 K. What is the specific heat capacity, assuming no heat loss?",
    ["15 J kg⁻¹ K⁻¹", "225 J kg⁻¹ K⁻¹", "1000 J kg⁻¹ K⁻¹", "4500 J kg⁻¹ K⁻¹"], 2,
    "Energy = Pt = 50 × 300 = 15 000 J. c = ΔE ÷ mΔθ = 15 000 ÷ (1.0 × 15) = 1000 J kg⁻¹ K⁻¹. Heat loss would make a real measurement too high."]);

M("ph-therm.1",
  ["Why is a thermistor placed in a potential divider in a thermostat circuit?",
    ["To heat the room", "So the output p.d. changes with temperature and can switch a heater on or off", "To keep the current constant", "To protect the thermistor"], 1,
    "As temperature changes, the thermistor's resistance changes, changing its share of the supply p.d. At a set value the output switches the heater circuit."],
  ["How is a calibration curve for a thermistor used?",
    ["To find its mass", "To read off the temperature that matches a measured resistance or output p.d.", "To find the current", "To check the battery"], 1,
    "The curve is plotted from known temperatures. Afterwards the thermistor reading alone tells you the temperature."],
  ["Why should you wait before taking each reading when calibrating a thermistor in a water bath?",
    ["To let the water evaporate", "So the thermistor reaches the same temperature as the water", "To let the current settle to zero", "To cool the thermometer"], 1,
    "The thermistor needs time to reach thermal equilibrium with the water, or its resistance will match an earlier temperature."]);

M("ph-therm.2",
  ["What is the internal energy of a substance?",
    ["The kinetic energy of the whole object", "The sum of the random kinetic and potential energies of its molecules", "The heat it contains", "Its temperature in kelvin"], 1,
    "Internal energy includes both the random motion of the molecules and the energy stored in the forces between them."],
  ["What is 27 °C in kelvin?",
    ["−246 K", "27 K", "246 K", "300 K"], 3,
    "T(K) = θ(°C) + 273 = 27 + 273 = 300 K. Temperature in gas law calculations must always be in kelvin."]);

M("ph-therm.3",
  ["How many moles of gas are in 0.024 m³ at 100 kPa and 300 K? (R = 8.31 J mol⁻¹ K⁻¹)",
    ["9.6 × 10⁻⁴", "0.96", "1.04", "96"], 1,
    "n = pV ÷ RT = (1.00 × 10⁵ × 0.024) ÷ (8.31 × 300) = 0.96 mol. Using kPa instead of Pa gives 9.6 × 10⁻⁴."],
  ["A fixed mass of gas is compressed at constant temperature until its pressure doubles. What happens to its volume?",
    ["It doubles", "It halves", "It stays the same", "It quarters"], 1,
    "Boyle's law: pV is constant at constant temperature, so doubling p halves V."],
  ["In core practical 14, why is the flask of gas fully submerged in the water bath?",
    ["To stop it floating", "So all the gas is at the temperature of the water", "To increase the pressure", "To cool the thermometer"], 1,
    "Any gas outside the bath would be at a different temperature, so the measured pressure would not match the water temperature."]);

M("ph-therm.4",
  ["What is the mean kinetic energy of a gas molecule at 300 K? (k = 1.38 × 10⁻²³ J K⁻¹)",
    ["4.14 × 10⁻²¹ J", "6.21 × 10⁻²¹ J", "1.24 × 10⁻²⁰ J", "6.21 × 10⁻²³ J"], 1,
    "½m⟨c²⟩ = 3/2 kT = 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J. kT alone gives 4.14 × 10⁻²¹."],
  ["Hydrogen and oxygen are at the same temperature. Which statement is correct?",
    ["Oxygen molecules are faster", "Their molecules have the same mean kinetic energy, so the lighter hydrogen molecules move faster on average", "Hydrogen molecules have more kinetic energy", "Both have the same speed"], 1,
    "Mean kinetic energy depends only on temperature. With the same ½mc², a smaller mass means a larger mean square speed."]);

M("ph-nuc.0",
  ["A nucleus has a mass defect of 0.030 u. What is its binding energy? (1 u = 931.5 MeV)",
    ["0.0279 MeV", "2.79 MeV", "27.9 MeV", "279 MeV"], 2,
    "Binding energy = 0.030 × 931.5 = 27.9 MeV."],
  ["What is the binding energy of a nucleus?",
    ["The energy released when it decays", "The energy needed to separate it completely into its individual nucleons", "The kinetic energy of its nucleons", "The energy of its electrons"], 1,
    "The same amount of energy is released when the nucleus forms from separate nucleons, which is why the nucleus has less mass than its parts."],
  ["What is the energy equivalent of 1 u in joules? (1 u = 1.66 × 10⁻²⁷ kg, c = 3.00 × 10⁸ m s⁻¹)",
    ["4.98 × 10⁻¹⁹ J", "1.49 × 10⁻¹⁰ J", "931.5 J", "5.0 × 10⁻³⁶ J"], 1,
    "E = mc² = 1.66 × 10⁻²⁷ × (3.00 × 10⁸)² = 1.49 × 10⁻¹⁰ J, which is 931.5 MeV."]);

M("ph-nuc.1",
  ["Why does fusion need very high temperatures?",
    ["To melt the fuel", "So nuclei have enough kinetic energy to overcome their electrostatic repulsion and get close enough to fuse", "To produce neutrons", "To slow the nuclei down"], 1,
    "Nuclei are positive and repel. Only at temperatures of millions of kelvin do they move fast enough to come within range of the strong force."],
  ["Why does the fission of uranium-235 release energy?",
    ["The products have less binding energy per nucleon", "The products have more binding energy per nucleon than uranium, so mass is lost", "Neutrons are destroyed", "Uranium gains mass"], 1,
    "Heavy nuclei are less tightly bound than the medium-sized products. The increase in total binding energy is released, matched by a drop in mass."],
  ["What is the role of the moderator in a fission reactor?",
    ["To absorb all the neutrons", "To slow neutrons down so they are more likely to cause further fission", "To cool the reactor", "To shield workers"], 1,
    "Slow (thermal) neutrons are much more likely to be captured by U-235. Control rods absorb neutrons; the coolant removes heat."]);

M("ph-nuc.2",
  ["Which radiation passes through paper but is stopped by a few millimetres of aluminium?",
    ["Alpha", "Beta", "Gamma", "All three"], 1,
    "Alpha is stopped by paper or a few cm of air. Gamma needs thick lead or concrete to reduce it significantly."],
  ["Uranium-238 (proton number 92) emits an alpha particle. What nucleus is formed?",
    ["Thorium-234, proton number 90", "Thorium-234, proton number 94", "Uranium-234, proton number 92", "Protactinium-238, proton number 93"], 0,
    "An alpha particle is ⁴₂He, so the nucleon number falls by 4 and the proton number by 2: 238 − 4 = 234 and 92 − 2 = 90."],
  ["A detector records 250 counts in 5.0 minutes. The background count is 20 per minute. What is the corrected count rate?",
    ["30 per minute", "46 per minute", "50 per minute", "230 per minute"], 0,
    "Measured rate = 250 ÷ 5.0 = 50 per minute. Corrected = 50 − 20 = 30 per minute. Subtracting 20 from 250 before dividing gives 46."],
  ["How does gamma emission change a nucleus?",
    ["The proton number falls by 2", "The nucleon number falls by 1", "Neither the nucleon number nor the proton number changes", "A neutron becomes a proton"], 2,
    "Gamma rays are photons carrying energy away from an excited nucleus. They have no charge or mass, so A and Z are unchanged."]);

M("ph-nuc.3",
  ["A sample has a half-life of 6.0 hours. How long does its activity take to fall from 800 Bq to 100 Bq?",
    ["12 hours", "18 hours", "24 hours", "48 hours"], 1,
    "800 → 400 → 200 → 100 is three half-lives: 3 × 6.0 = 18 hours."],
  ["A nuclide has a half-life of 20 minutes. What is its decay constant?",
    ["0.0347 s⁻¹", "5.78 × 10⁻⁴ s⁻¹", "8.3 × 10⁻⁴ s⁻¹", "1730 s⁻¹"], 1,
    "λ = ln 2 ÷ t½ = 0.693 ÷ 1200 s = 5.78 × 10⁻⁴ s⁻¹. 0.0347 is the value per minute, not per second."],
  ["A sample contains 1.0 × 10²⁰ nuclei with a decay constant of 2.0 × 10⁻¹⁰ s⁻¹. What is its activity?",
    ["2.0 × 10⁻³⁰ Bq", "5.0 × 10²⁹ Bq", "2.0 × 10¹⁰ Bq", "2.0 × 10³⁰ Bq"], 2,
    "A = λN = 2.0 × 10⁻¹⁰ × 1.0 × 10²⁰ = 2.0 × 10¹⁰ Bq."],
  ["What does it mean that radioactive decay is random?",
    ["Nuclei decay at regular intervals", "It is impossible to predict which nucleus will decay next, or when", "The half-life changes randomly", "Decay depends on temperature"], 1,
    "Each nucleus has a constant probability of decaying per second, λ. With very large numbers, the overall pattern is predictable even though single decays are not."]);

M("ph-osc.0",
  ["What is the condition for simple harmonic motion?",
    ["Constant acceleration", "Acceleration proportional to displacement and directed towards the equilibrium position", "Constant velocity", "Acceleration proportional to velocity"], 1,
    "a = −ω²x. The minus sign shows the acceleration always points back towards equilibrium."],
  ["An object oscillates in SHM with amplitude 0.050 m and frequency 2.0 Hz. What is its maximum speed?",
    ["0.10 m s⁻¹", "0.20 m s⁻¹", "0.63 m s⁻¹", "7.9 m s⁻¹"], 2,
    "ω = 2πf = 12.6 rad s⁻¹, and vmax = ωA = 12.6 × 0.050 = 0.63 m s⁻¹. fA gives 0.10, which leaves out 2π."]);

M("ph-osc.1",
  ["What is the period of a simple pendulum 1.0 m long? (g = 9.81 N kg⁻¹)",
    ["0.32 s", "1.0 s", "2.0 s", "6.3 s"], 2,
    "T = 2π√(l ÷ g) = 2π√(1.0 ÷ 9.81) = 2.0 s. The period does not depend on the mass or (for small swings) the amplitude."],
  ["A 0.50 kg mass oscillates on a spring of stiffness 200 N m⁻¹. What is the period?",
    ["0.050 s", "0.31 s", "3.2 s", "20 s"], 1,
    "T = 2π√(m ÷ k) = 2π√(0.50 ÷ 200) = 2π × 0.050 = 0.31 s. 0.050 s leaves out 2π."],
  ["The mass on a spring is increased by a factor of 4. What happens to the period?",
    ["It halves", "It doubles", "It is multiplied by 4", "It is unchanged"], 1,
    "T ∝ √m, so √4 = 2: the period doubles. For a pendulum, the mass has no effect."]);

M("ph-osc.2",
  ["How do the kinetic and potential energy of an undamped oscillator change during each cycle?",
    ["Both stay constant", "They swap between each other, while their total stays constant", "Both increase", "Both are greatest at the equilibrium position"], 1,
    "Kinetic energy is greatest at the equilibrium position and potential energy at the extremes. With no damping, the total does not change."],
  ["In SHM, what is the velocity at maximum displacement?",
    ["Maximum", "Zero", "Half the maximum", "Equal to the acceleration"], 1,
    "At the extremes the object momentarily stops before reversing, so velocity is zero, while the acceleration is greatest."],
  ["The amplitude of an oscillator doubles. What happens to its total energy?",
    ["It doubles", "It is multiplied by 4", "It halves", "It stays the same"], 1,
    "Total energy = ½mω²A², so it is proportional to amplitude squared: 2² = 4."]);

M("ph-osc.3",
  ["When does resonance occur?",
    ["When damping is very large", "When the driving frequency equals the natural frequency, so the amplitude is greatest", "When the oscillator stops", "When the amplitude is zero"], 1,
    "Energy is transferred most efficiently when the driver matches the natural frequency, so the amplitude builds up to a maximum."],
  ["How does increasing the damping change a resonance curve?",
    ["The peak gets higher and sharper", "The peak gets lower and broader", "The peak moves to a much higher frequency", "There is no change"], 1,
    "More damping removes more energy each cycle, so the maximum amplitude is smaller and the response is spread over more frequencies. The peak shifts slightly lower."],
  ["Why is a car's suspension designed to be close to critically damped?",
    ["So it oscillates for a long time", "So it returns to equilibrium quickly without oscillating", "So it never moves", "So it resonates"], 1,
    "Critical damping brings the system to rest in the shortest time without overshooting, giving a smooth ride after a bump."]);

M("ph-astro.0",
  ["The Earth has a mass of 6.0 × 10²⁴ kg and a radius of 6.4 × 10⁶ m. What is g at its surface? (G = 6.67 × 10⁻¹¹ N m² kg⁻²)",
    ["1.6 N kg⁻¹", "9.8 N kg⁻¹", "6.3 × 10⁷ N kg⁻¹", "4.0 × 10¹⁴ N kg⁻¹"], 1,
    "g = GM ÷ r² = 6.67 × 10⁻¹¹ × 6.0 × 10²⁴ ÷ (6.4 × 10⁶)² = 9.8 N kg⁻¹. Forgetting to square r gives 6.3 × 10⁷."],
  ["The distance between two masses is halved. What happens to the gravitational force between them?",
    ["It halves", "It doubles", "It is multiplied by 4", "It quarters"], 2,
    "F = Gm₁m₂ ÷ r², an inverse square law. Halving r multiplies F by 2² = 4."],
  ["Why do all objects in a uniform gravitational field fall with the same acceleration, ignoring air resistance?",
    ["Heavy objects have more air resistance", "The gravitational force is proportional to mass, so force ÷ mass is the same for all", "Light objects fall faster", "Gravity does not depend on mass"], 1,
    "F = mg, so a = F ÷ m = g whatever the mass. Galileo's and Newton's ideas agree on this."]);

M("ph-astro.1",
  ["What is the gravitational potential at the Earth's surface? (GM = 4.0 × 10¹⁴ N m² kg⁻¹, r = 6.4 × 10⁶ m)",
    ["−6.3 × 10⁷ J kg⁻¹", "+6.3 × 10⁷ J kg⁻¹", "−9.8 J kg⁻¹", "−4.0 × 10¹⁴ J kg⁻¹"], 0,
    "Vgrav = −GM ÷ r = −4.0 × 10¹⁴ ÷ 6.4 × 10⁶ = −6.3 × 10⁷ J kg⁻¹. It is negative because work must be done to move a mass to infinity, where V = 0."],
  ["What is one difference between gravitational and electric fields?",
    ["Only gravitational fields follow an inverse square law", "Gravitational forces are always attractive, but electric forces can attract or repel", "Electric fields act only on masses", "Gravitational fields have no potential"], 1,
    "Both are inverse square fields with potentials that vary as 1/r. Mass has only one sign, but charge can be positive or negative."]);

M("ph-astro.2",
  ["What is the period of a geostationary satellite's orbit?",
    ["About 90 minutes", "24 hours", "28 days", "1 year"], 1,
    "It orbits above the equator once a day in the same direction as the Earth spins, so it stays above the same point on the surface."],
  ["A satellite orbits the Earth at a radius of 7.0 × 10⁶ m. What is its orbital speed? (GM = 4.0 × 10¹⁴ N m² kg⁻¹)",
    ["87 m s⁻¹", "7.6 × 10³ m s⁻¹", "5.7 × 10⁷ m s⁻¹", "3.0 × 10⁸ m s⁻¹"], 1,
    "Gravity provides the centripetal force: GMm ÷ r² = mv² ÷ r, so v = √(GM ÷ r) = √(4.0 × 10¹⁴ ÷ 7.0 × 10⁶) = 7.6 × 10³ m s⁻¹."],
  ["A satellite's orbital radius is increased by a factor of 4. What happens to its period?",
    ["It doubles", "It is multiplied by 4", "It is multiplied by 8", "It is multiplied by 16"], 2,
    "Kepler's third law: T² ∝ r³, so T ∝ r^1.5. Multiplying r by 4 multiplies T by 4^1.5 = 8."]);

M("ph-astro.3",
  ["A star has a surface temperature of 5800 K. At what wavelength is its emission peak? (Wien's constant = 2.90 × 10⁻³ m K)",
    ["5.0 × 10⁻⁷ m", "5.0 × 10⁻⁴ m", "16.8 m", "2.0 × 10⁶ m"], 0,
    "λmax = 2.90 × 10⁻³ ÷ T = 2.90 × 10⁻³ ÷ 5800 = 5.0 × 10⁻⁷ m, in the visible."],
  ["Two stars have the same surface temperature, but one has twice the radius. How do their luminosities compare?",
    ["Equal", "The larger is twice as luminous", "The larger is 4 times as luminous", "The larger is 16 times as luminous"], 2,
    "L = σAT⁴ with A = 4πr². Twice the radius gives 4 times the area, so 4 times the luminosity at the same temperature."],
  ["What is a black body?",
    ["An object that reflects all radiation", "An object that absorbs all the radiation falling on it and emits radiation depending only on its temperature", "A black hole", "An object with no temperature"], 1,
    "Stars are close to black bodies, which is why Wien's law and the Stefan–Boltzmann law can be applied to them."]);

M("ph-astro.4",
  ["A star has a parallax angle of 0.50 arcseconds. How far away is it?",
    ["0.50 pc", "1.0 pc", "2.0 pc", "4.0 pc"], 2,
    "Distance in parsecs = 1 ÷ parallax angle in arcseconds = 1 ÷ 0.50 = 2.0 pc."],
  ["The Sun's luminosity is 3.9 × 10²⁶ W and it is 1.5 × 10¹¹ m from Earth. What is the intensity of sunlight reaching Earth?",
    ["1.4 × 10³ W m⁻²", "5.5 × 10³ W m⁻²", "2.1 × 10¹⁴ W m⁻²", "2.6 × 10¹⁵ W m⁻²"], 0,
    "I = L ÷ 4πd² = 3.9 × 10²⁶ ÷ (4π × (1.5 × 10¹¹)²) = 1.4 × 10³ W m⁻². Using πd² gives 5.5 × 10³."],
  ["Why can trigonometric parallax only be used for relatively nearby stars?",
    ["Distant stars do not move", "For distant stars the parallax angle is too small to measure accurately", "Distant stars are too bright", "Parallax only works for planets"], 1,
    "The angle is inversely proportional to the distance. Beyond a few hundred parsecs (from Earth-based telescopes) it is too small, so standard candles are used."]);

M("ph-astro.5",
  ["Where are white dwarfs found on a Hertzsprung–Russell diagram?",
    ["Top right", "Bottom left", "Top left", "Along the main sequence"], 1,
    "White dwarfs are hot (left) but very small, so they have low luminosity (bottom). Red giants are top right."],
  ["What process provides the energy of main-sequence stars?",
    ["Fission of heavy elements", "Fusion of hydrogen into helium in the core", "Gravitational collapse alone", "Burning of carbon"], 1,
    "A star spends most of its life on the main sequence, fusing hydrogen into helium. When the core hydrogen runs out it leaves the main sequence."],
  ["What will the Sun become at the end of its life?",
    ["A black hole", "A red giant, then a white dwarf", "A neutron star", "A supernova"], 1,
    "Low-mass stars swell into red giants, shed their outer layers as a planetary nebula, and leave a white dwarf core."],
  ["What is the end point of a star with a mass much greater than the Sun's?",
    ["A white dwarf", "A supernova leaving a neutron star or black hole", "A red dwarf", "A main sequence star"], 1,
    "Massive stars become red supergiants, then their cores collapse in a supernova. The remnant core is a neutron star or, if massive enough, a black hole."]);

M("ph-astro.6",
  ["A spectral line at 656 nm in the lab is seen at 669 nm in a galaxy's spectrum. What is the galaxy's recession speed? (c = 3.0 × 10⁸ m s⁻¹)",
    ["5.9 × 10³ m s⁻¹", "5.9 × 10⁶ m s⁻¹", "3.0 × 10⁸ m s⁻¹", "1.5 × 10¹⁰ m s⁻¹"], 1,
    "z = Δλ ÷ λ = 13 ÷ 656 = 0.0198. v = zc = 0.0198 × 3.0 × 10⁸ = 5.9 × 10⁶ m s⁻¹, moving away (redshift)."],
  ["A galaxy is 100 Mpc away. H₀ = 70 km s⁻¹ Mpc⁻¹. What is its recession speed?",
    ["0.70 km s⁻¹", "1.4 km s⁻¹", "70 km s⁻¹", "7000 km s⁻¹"], 3,
    "Hubble's law: v = H₀d = 70 × 100 = 7000 km s⁻¹. Dividing gives 1.4, which is wrong."],
  ["How can the Hubble constant be used to estimate the age of the universe?",
    ["Age ≈ H₀", "Age ≈ 1 ÷ H₀, with H₀ in s⁻¹", "Age ≈ H₀²", "It cannot be used"], 1,
    "If galaxies have moved apart at a constant rate, the time since they were together is d ÷ v = 1 ÷ H₀, about 14 billion years."],
  ["What does the redshift of distant galaxies show?",
    ["The universe is shrinking", "The universe is expanding", "Galaxies are getting hotter", "Light slows down over long distances"], 1,
    "Almost all distant galaxies are redshifted, and more distant ones more so (Hubble's law), so space itself is expanding."]);

M("ph-astro.7",
  ["What determines whether the universe will expand forever or eventually contract?",
    ["Its temperature", "Its mean density compared with the critical density (and the effect of dark energy)", "The speed of light", "The number of stars"], 1,
    "Above the critical density, gravity could eventually stop the expansion; below it, expansion continues. Dark energy complicates this, since it accelerates the expansion."],
  ["Observations of distant type Ia supernovae suggest what about the universe's expansion?",
    ["It is slowing down", "It is speeding up", "It has stopped", "It is reversing"], 1,
    "The supernovae are dimmer than expected, so further away, which implies the expansion is accelerating. The cause is called dark energy."]);

/* ---------- Practical skills (Units 3 and 6) ---------- */
M("ph-p1.0",
  ["Which is the best way to time the period of a pendulum?",
    ["Time one swing with a stopwatch", "Time 20 oscillations and divide by 20", "Time half a swing", "Use a ruler"], 1,
    "Timing many oscillations makes the reaction-time uncertainty a small fraction of the total, giving a more precise period."],
  ["Why is a fiducial marker used when timing oscillations?",
    ["To measure the amplitude", "To give a fixed reference point, usually at the centre of the oscillation, to start and stop timing", "To slow the pendulum", "To measure the length"], 1,
    "The bob moves fastest at the centre, so its passing is easiest to judge there. The marker makes each count start at the same point."]);

M("ph-p1.1",
  ["Why is a set square used to read the position of a pointer against a vertical metre rule?",
    ["To measure angles", "To read the scale at right angles and avoid parallax error", "To hold the rule", "To find the zero error"], 1,
    "Lining up the set square with the pointer and the scale removes the error from viewing at an angle."],
  ["A micrometer reads 0.02 mm when fully closed. A wire then reads 0.56 mm. What is its diameter?",
    ["0.54 mm", "0.56 mm", "0.58 mm", "0.28 mm"], 0,
    "This is a zero error, a systematic error. Subtract it: 0.56 − 0.02 = 0.54 mm."]);

M("ph-p1.2",
  ["A length is measured as 50.0 ± 0.5 cm. What is its percentage uncertainty?",
    ["0.5%", "1.0%", "5.0%", "10%"], 1,
    "Percentage uncertainty = 0.5 ÷ 50.0 × 100 = 1.0%."],
  ["Two lengths, each with an uncertainty of ±0.1 cm, are added. What is the uncertainty in the total?",
    ["±0.05 cm", "±0.1 cm", "±0.2 cm", "±0.01 cm"], 2,
    "When quantities are added or subtracted, their absolute uncertainties add: 0.1 + 0.1 = 0.2 cm. Percentage uncertainties add when multiplying or dividing."]);

M("ph-p1.3",
  ["What is 0.004560 written to 3 significant figures?",
    ["0.005", "0.00456", "0.0046", "0.004"], 1,
    "Leading zeros are not significant. The first three significant figures are 4, 5 and 6, giving 0.00456."],
  ["A best-fit line passes through (0.10, 0.50) and (0.60, 3.0). What is its gradient?",
    ["0.20", "5.0", "6.0", "2.5"], 1,
    "Gradient = Δy ÷ Δx = (3.0 − 0.50) ÷ (0.60 − 0.10) = 2.5 ÷ 0.50 = 5.0."]);

M("ph-p1.4",
  ["Which of these is a systematic error?",
    ["Reaction time varying between readings", "A balance that reads 0.5 g with nothing on it", "Random fluctuations in a reading", "Misreading a scale once"], 1,
    "A zero error shifts every reading by the same amount. Repeating does not remove it; it must be found and corrected."],
  ["Results are close to the accepted value. How are they described?",
    ["Precise", "Accurate", "Repeatable", "Valid"], 1,
    "Accuracy is closeness to the true value. Precision is how closely repeated readings agree with each other."]);

M("ph-p1.5",
  ["In core practical 7 (resistivity), why is the current kept small?",
    ["To save the battery", "To stop the wire heating up, which would change its resistance", "To make the voltmeter work", "To reduce the length"], 1,
    "A metal's resistance rises with temperature. A small current, switched on only briefly for each reading, keeps the temperature steady."],
  ["In core practical 2 (viscosity), why should the ball be dropped along the centre of the tube?",
    ["To make it fall faster", "So it is far from the walls, which would increase the drag", "To reduce the upthrust", "So it is easier to see"], 1,
    "Stokes' law assumes the fluid extends a long way around the sphere. Close to the walls the drag is larger and the measured viscosity would be too high."]);

M("ph-p2.0",
  ["In core practical 16 (forced oscillations), what is varied?",
    ["The mass", "The driving frequency", "The spring constant", "The temperature"], 1,
    "The amplitude is measured as the frequency of the driver is changed, to find the resonance peak. Damping can then be changed to see its effect."],
  ["In core practical 11, a graph of ln V against t is plotted for a discharging capacitor. How is the time constant found?",
    ["It equals the gradient", "It equals −1 ÷ gradient", "It equals the y-intercept", "It equals the area"], 1,
    "ln V = ln V₀ − t ÷ RC, so the gradient is −1/RC. The time constant RC = −1 ÷ gradient."]);

M("ph-p2.1",
  ["Data follow y = kxⁿ. Which graph gives a straight line with gradient n?",
    ["y against x", "ln y against ln x", "ln y against x", "y against ln x"], 1,
    "Taking logs: ln y = n ln x + ln k, which has the form y = mx + c with gradient n and intercept ln k."],
  ["A graph of ln A against t for a radioactive sample has a gradient of −0.0231 s⁻¹. What is the half-life?",
    ["0.016 s", "0.0231 s", "30 s", "43 s"], 2,
    "The gradient is −λ, so λ = 0.0231 s⁻¹ and t½ = ln 2 ÷ λ = 0.693 ÷ 0.0231 = 30 s. 1 ÷ λ = 43 s is the mean lifetime, not the half-life."]);

M("ph-p2.2",
  ["How is the uncertainty in a gradient found from a graph with error bars?",
    ["From the size of the largest error bar", "From the difference between the gradients of the best-fit line and the worst acceptable line", "From the y-intercept", "By doubling the gradient"], 1,
    "The worst line passes through all the error bars with the greatest or least possible gradient. The difference from the best line is the uncertainty."],
  ["What does an error bar on a plotted point show?",
    ["The mistake in the reading", "The range within which the true value is likely to lie", "The mean of the results", "The gradient"], 1,
    "Error bars come from the uncertainty in each value, often from half the range of repeat readings."]);

M("ph-p2.3",
  ["A measured value of g is 9.6 ± 0.3 N kg⁻¹. The accepted value is 9.81 N kg⁻¹. What can be concluded?",
    ["The result is wrong", "The result is consistent with the accepted value, because 9.81 lies within the uncertainty range", "The uncertainty is too small", "The experiment must be repeated"], 1,
    "The range is 9.3 to 9.9 N kg⁻¹, which includes 9.81. The result agrees within its uncertainty."],
  ["A student measures the count rate from a radioactive source with a GM tube. Why should each count be taken over a long time?",
    ["To let the source warm up", "To reduce the percentage uncertainty, because decay is random", "To remove the background count", "To increase the half-life"], 1,
    "Counts vary randomly about the mean. A larger total count N has an uncertainty of about √N, so the percentage uncertainty (1/√N) falls as the counting time increases."]);

M("ph-p2.4",
  ["What is an advantage of using a data logger with a sensor?",
    ["It never needs calibrating", "It can take many readings quickly and at precise intervals, without reaction time", "It increases the accuracy of every reading automatically", "It removes the need for a graph"], 1,
    "Data loggers are ideal for fast changes, such as a capacitor discharge or a falling magnet, and record values automatically."],
  ["A video is recorded at 50 frames per second. What is the time between frames?",
    ["0.020 s", "0.50 s", "50 s", "2.0 s"], 0,
    "Time between frames = 1 ÷ frame rate = 1 ÷ 50 = 0.020 s. A higher frame rate gives finer time resolution."]);
})();

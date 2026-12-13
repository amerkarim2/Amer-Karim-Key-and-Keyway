# Amer Karim — Key and Keyway (المفتاح والمجرى)

An Arabic machine-design page: the shear stress in a shaft key, the crushing stress on its side, and the key length a stated allowable stress needs. Shaft Torsion covers what the shaft carries; the key that hands that torque to the hub was the gap.

Live page: https://amerkarim2.github.io/Amer-Karim-Key-and-Keyway/

## What it does

**Card 1 — shear in the key.** The force at the shaft surface is T/(d/2) and it acts on the key's width times its length,

    τ = 2T / (d b l)

300 N·m on a 40 mm shaft with a 12 mm by 40 mm key gives 15 000 N and 31.25 MPa.

**Card 2 — crushing on the side.** The side of the key bears on half its height,

    σ_c = 4T / (d l h)

which is 93.75 MPa for an 8 mm key on the same shaft, three times the shear stress, which is why a key usually fails in crushing first.

**Card 3 — the length for an allowed stress.** Turned round,

    l = 2T / (d b τ_allow)

and 40 MPa on the same shaft asks for 31.25 mm of key, which put back into card one returns exactly 40 MPa.

## Refusals (all in Arabic)

- A key width equal to or larger than the shaft diameter.
- A torque, a width, a length, a height or an allowable stress of zero or less.
- Anything that is not a number.

## Limits

- A parallel key in one keyway. No Woodruff key, no taper key, no spline and no multiple keys on one shaft.
- Static strength. No fatigue, no shock load and no allowance for the clearance that lets the key rock in its keyway.
- The shear is taken on the full key section and the crushing on half the height, which is the usual school convention; a real key carries a little less because of the chamfer and the fit.
- The stresses are inputs. The page does not look up an allowable stress for a key steel, and it does not apply a factor of safety.
- No check on the hub or the shaft itself: a key is usually not the weakest part of a shaft-hub joint, and the page does not say so.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.
# Gemini prompts for the project images

Each image is a product shot of the real app. Its devices show your actual screens, and the scene around them is built from what the app does.

**How to use:**

1. Open a new Gemini chat for each project.
2. Attach the reference screenshots listed for it, from `docs/image-refs/`. For a better result, swap in your own screenshot of a richer inner page (a dashboard, results screen or chat), since mine only show the public landing or login page.
3. Paste the **style block**, then the project's prompt, in one message.
4. Save the result as `public/sites/ayush/<file>` with the file name listed, replacing the current one. Then tell Claude so it can clear the image cache.

## Style block (use with every prompt)

```
Create a 4:3 landscape hero image for a developer portfolio project card, in the style of a premium product launch shot (like an Apple or Linear marketing render).

Devices: show the app on the device(s) described below, at a slight three-quarter angle, with realistic reflections and soft shadows. The screens must show the attached screenshot(s) exactly as given: do not redraw, restyle, translate or invent any text or UI on the screens. Crop or scale the screenshot to fit the screen if needed.

Scene: around the devices, add a few 3D objects that come straight from what this app does (listed below), in a soft matte clay style, arranged so they frame the devices without covering the screens. Keep the devices and objects in the centre, with breathing room on every side, so the image still works cropped to a square or to a wide 2:1.

Lighting and colour: the backdrop is a deep night indigo (#111735 to #1b2350) with a warm saffron (#ffb36b) and sunrise-orange (#e27a3f) glow rising behind the devices, like dawn over the Himalayas. The 3D objects may use the app's own brand colours, given below, so the scene matches the screen.

Do not add any text, logos or labels outside the screens, and no watermark. No people.
```

## Project prompts

### 6K Hills (file: `six-k-hills-cover.webp`)

Attach: `six-k-hills-desktop.jpg`, `six-k-hills-phone.jpg`

```
App: 6K Hills, an AI travel concierge and booking platform for Darjeeling, with an Android app and a web app.
Devices: a laptop showing the desktop screenshot, with a phone showing the phone screenshot leaning against it in front, slightly to the right.
Objects: a small snow-capped Kanchenjunga ridge behind the laptop catching the sunrise; a few terraced tea-garden steps at the base; a tiny red Darjeeling ropeway cable car on a wire across the background; a floating chat bubble with a glowing sparkle (the AI concierge); and a small weather card with a sun-behind-cloud icon (the Tiger Hill live weather widget).
Brand colours: deep forest green, emerald (#10b981) and warm gold, as on the screen.
```

### Digital Report Card (file: `report-card-cover.webp`)

Attach: `report-card-desktop.jpg`, `report-card-phone.jpg`

```
App: a role-based report card system used by St. Helen's School for 400+ students. Teachers enter marks, admins manage records, and students view and download PDF report cards.
Devices: a laptop showing the desktop screenshot, with a phone showing the phone screenshot standing beside it.
Objects: a printed A4 report card sliding out beside the laptop, with grade rows and a small school crest in its header (no readable words); a stack of three ID-style role badges for admin, teacher and student; a small graduation cap; and a shield with a check mark for secure login.
Brand colours: royal blue (#1d4ed8) and white, with a touch of crest red and gold.
```

### JeevanMitra (file: `jeevan-mitra-cover.webp`)

Attach: `jeevan-mitra-desktop.jpg`, `jeevan-mitra-phone.jpg`

```
App: JeevanMitra, a voice-first livelihood assistant built for the Smart India Hackathon. Rural users speak in Hindi or English, and the app matches them to training and jobs. It works offline.
Devices: a phone in the front-centre showing the phone screenshot, with a tablet or laptop behind it showing the desktop screenshot.
Objects: a glowing microphone with soft sound waves rising from the phone; three small floating job cards for tailoring (a sewing machine), farming (a tractor) and repair work (a wrench); a sapling growing from a small mound of soil; and a tiny offline icon of a cloud with a check mark. Faint village rooftops and green fields sit at the base.
Brand colours: deep forest green (#1f5a43), sage and warm cream, as on the screen.
```

### GradeMaster (file: `grade-master-cover.webp`)

Attach: `grade-master-desktop.jpg`, `grade-master-phone.jpg`

```
App: GradeMaster, a grade calculator and end-term score predictor for IIT Madras BS students. You enter quiz and assignment scores, and it shows your grade or the end-term score you need for a target grade.
Devices: a laptop showing the desktop screenshot, with a phone showing the phone screenshot in front of it.
Objects: a row of seven glossy grade tiles floating in an arc above the laptop, each a single letter (S, A, B, C, D, E, U) in the same colours as the grade scale on the screen; a target with an arrow in the bullseye; a small stack of answer sheets marked with ticks; and a rising line graph ribbon.
Brand colours: near-black UI with bright blue (#3b82f6) accents, as on the screen.
```

### Buzzline (file: `buzzline-cover.webp`)

Attach: `buzzline-desktop.jpg`, `buzzline-phone.jpg`

```
App: Buzzline, live campus queue tracking. Students check real-time wait times at the canteen, library, print hub, clinic and gym, and claim a digital fast pass to skip the line.
Devices: a laptop showing the desktop screenshot, with a phone showing the phone screenshot in front of it.
Objects: a small isometric campus diorama behind the devices (a canteen, a library, a clinic with a cross, a gym), each with a short line of tiny clay figures and a floating ring timer above it; and a glowing golden ticket with a lightning bolt (the fast pass) popping out of the phone screen.
Brand colours: clean white UI with black buttons and yellow (#facc15) highlights, as on the screen.
```

### Sajilo Stay (file: `sajilo-stay-cover.webp`)

Attach: `sajilo-stay-desktop.jpg`

```
App: Sajilo Stay, an offline-first hosting book for homestay owners in Darjeeling, in English and Nepali. Hosts set up their listing and get a price suggestion.
Devices: a phone in the front-centre. Show the centre column of the attached screenshot on its screen (the form card). Put a tablet behind it at an angle, showing the full screenshot.
Objects: a cosy Darjeeling homestay cottage with a warmly lit window and a steaming teacup on the sill; rows of tea bushes on the slope beneath it; a small Nepali-and-English language toggle chip; and a cloud icon with a check mark for offline sync.
Brand colours: soft teal-mint background with dark green (#1f5a43) buttons, as on the screen.
```

### Kanaka Sweets (file: `kanaka-sweets-cover.webp`)

Attach: `kanaka-sweets-desktop.jpg`

```
App: Kanaka Sweets & Bakery, an online store for a family-run sweet shop in Vijayawada, with home delivery or pickup, Razorpay checkout and an admin panel for the owner.
Devices: a laptop showing the attached screenshot, with a phone in front showing the screenshot's hero area cropped to a phone screen.
Objects: an open maroon-and-gold festive gift box beside the laptop, filled with kaju katli diamonds, round boondi ladoos and golden Mysore pak; a small brass diya with a flame; a few marigold flowers; and a little delivery scooter with a parcel.
Brand colours: deep maroon (#7a1f2b), cream and gold, as on the screen.
```

## Tips

- If Gemini redraws the screen with gibberish text, reply: "Put the attached screenshot on the screen exactly as it is. Do not redraw it."
- If the scene drifts from the palette, reply: "Keep the backdrop deep indigo #111735 with a saffron #ffb36b sunrise glow behind the devices."
- Ask for at least 1600 px wide output.

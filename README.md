# SOURAJITVFX SENSI

A mobile-first sensitivity recommendation tool. It searches commonly used phone models by brand or device name, creates an editable starting profile, and supports multiple mobile shooters. Profiles are local recommendations, not official or guaranteed in-game values.

## Run locally

Serve the `public/` directory with any static HTTP server. For example:

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory public
```

Open `/` on the server. No backend, account, or external library dependencies are required.

## Deploy to Vercel

Import the GitHub repository into Vercel. The included `vercel.json` runs `pnpm build` and publishes `dist/`; the build script copies the static site from `public/`. The project uses pnpm 11.25.0 and has no third-party package dependencies.

## Device recommendations

The catalogue includes commonly searched Apple, Samsung, OnePlus, Xiaomi, POCO, Realme, Google, Vivo, iQOO, Motorola, Nothing, OPPO, Infinix and Tecno models. Unlisted phones can use a clearly labeled 90 Hz balanced baseline. Sensitivity settings are adjustable and should be calibrated in each game's training mode.

# SG Flood Watch 🌊

Real-time Singapore flood alerts, sourced live from LTA DataMall — available wherever you are.

## Platforms

| Platform | Description | Link |
|---|---|---|
| 🌐 Web app | Live map, danger overlay, push notifications, offline support | [main-site/](main-site) — [sgflood.uwuapps.org](https://sgflood.uwuapps.org) |
| 🤖 Telegram bot | Subscribe to alerts, check flood status near you, no app install needed | [telegram-bot/](telegram-bot) — [t.me/sgfloods_bot](https://t.me/sgfloods_bot) |

The web app's tray, dialogs and map controls are liquid glass, with a High and Low
graphics setting in the Theme window.

## Repository structure

```
sgflood-watch/
├── main-site/       # Web app (static site + serverless API)
├── docs/            # liquid-glass-spec.md, how the liquid glass works
└── telegram-bot/    # Telegram bot (Node.js + Telegraf)
```

Each platform has its own README with setup instructions.

## License

[MIT](LICENSE)

# Test Report

## Automated Checks

| Check | Result |
|---|---|
| Mobile TypeScript (`npx tsc --noEmit`) | Pass |
| FastAPI server startup | Pass |
| `GET /api/health` | Pass |
| Android device/emulator connection | Blocked - no device listed |
| Expense reference visual comparison | Blocked - `05_expenses_income.png` missing |
| Native alarm scheduling | Blocked - custom development module/emulator not available |

## Known Environment Limitations

- The workspace contains seven of the eight tagged reference images. The expense reference is absent.
- No Android emulator or physical device is currently connected.
- AI and web-search API keys are not present.
- Native AlarmManager and speech-recognition behavior require a custom development build and Android device/emulator verification.

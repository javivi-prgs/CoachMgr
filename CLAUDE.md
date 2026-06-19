# 🤖 COACHMGR V2.1 - Control Panel

This file provides guidance to Claude Code and other AI Agents. It persists project context, agent roles, and the current roadmap.

## 📌 Project Status
- **Current Phase:** Maintenance & Modularization.
- **Core File:** `App.js` (Monolithic, 3000+ lines). **Handle with extreme care.**
- **Last Sync:** April 16, 2026.
- **Primary Goal:** Automate client management and stabilize offline/physical device testing.

---

## 🛠 Commands & Environment

**Frontend (Expo):**
- `npm start` (Dev server) | `npm run web` | `npm run android` | `npm run ios`

**Backend (Node):**
- `node server/index.js` (Express on port 3000)

---

## 🤖 Agent Definitions (Roles)
*When summoning an agent, tell Claude: "Act as [Agent Name] based on CLAUDE.md"*

1. **Architect:** Focused on the 3000+ line `App.js`. Its mission is to suggest how to split logic into components without breaking the 10+ modal flags or the state.
2. **Developer:** Responsible for Express routes and React Native UI. Must ensure `AsyncStorage` consistency.
3. **Tester:** Specialized in `API_URL` validation for physical devices and offline fallback verification.

---

## 📜 Rules of Gold (Agent Instructions)
- **Safe-Guard:** Before editing `App.js`, create a mental map of the 10+ modal visibility flags.
- **Connectivity:** Always check if a change affects the `API_URL` (localhost vs Local IP).
- **Persistence:** Any UI preference change must be mirrored in `AsyncStorage` (`@dark_mode`, `@user_session`).
- **Data Integrity:** Routine/Diet templates must remain as valid JSON strings in `zona1Texto`/`zona2Texto`.

---

## 📅 Roadmap & TODO (Persistent Memory)

### 🔴 High Priority (Next Actions)
- [ ] **Physical Device Fix:** Implement a script to auto-detect Local IP and update `API_URL`.
- [ ] **Rate Limiting:** Add `express-rate-limit` to `/api/register` and `/api/login` to prevent brute-force attacks.
- [ ] **Refactor Plan:** Identify the first 500 lines of `App.js` that can be moved to a `components/` folder.

### 🟡 Medium Priority
- [ ] Enhance Diet templates (`@diet_templates`) with more ingredient categories.
- [ ] Add loading skeletons for Client CRUD operations.

### 🟢 Completed
- [x] Initial `CLAUDE.md` configuration.
- [x] Backend Express 5 + Mongoose setup.
- [x] Refactorizar AuthScreen con sistema de temas centralizado.
- [x] Unificar Modo Oscuro en App.js (Modals, Dashboard, Cards) usando objeto `COLORS`.
- [x] Añadir validaciones de seguridad en backend (`register`) — email (regex), contraseña (mín. 6), nombre (mín. 2, trimmed), bcrypt documentado.

---

## 🏗 Architecture Snippet (Quick Ref)
- **Auth:** Session via `@user_session`.
- **DB:** MongoDB Atlas (`MONGO_URI`).
- **UI:** Dark mode via `isDarkMode`.
- **Client Tiers:** `normal` / `premium` (controlled by trainer `ownerId`).
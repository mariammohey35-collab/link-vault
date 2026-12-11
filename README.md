# Link Vault

A web app to save, organize, and manage your favorite links.

## Libraries & Their Purpose in This Project

| Library | Purpose in Link Vault |
|---|---|
| react-router-dom | Navigation between pages (Login, Register, Dashboard) and protecting private routes |
| axios | Sending requests to the backend API (auth, CRUD for links) with a shared base config and token handling |
| zustand | Lightweight global state: logged-in user, auth token, and the saved links list |
| formik | Managing form state and submission for login, register, and add/edit link forms |
| yup | Validation schemas for Formik (valid email, strong password, valid URL) |
| tailwindcss | Utility-first styling driven by centralized design tokens |
| react-icons (optional) | Icons for buttons and UI (copy, delete, edit, etc.) |

## Design Tokens

All colors, border radius, font sizes, and spacing are defined in `src/index.css` inside the `@theme` block. Never hardcode these values in components; always use the token-based Tailwind classes.

## Folder Structure

| Folder | Purpose |
|---|---|
| src/components | Reusable UI components |
| src/pages | Full pages (Login, Register, Dashboard) |
| src/routes | Routing setup and protected routes |
| src/store | Zustand stores |
| src/services | API calls (axios instance) |
| src/hooks | Custom hooks |
| src/utils | Helpers and validation schemas |
| src/assets | Images and icons |

## Getting Started

```bash
npm install
npm run dev
```
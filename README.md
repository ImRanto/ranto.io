# Portfolio Personnel | RAFALIMANANA Ranto Handraina

Bienvenue sur le dépôt de mon portfolio professionnel. Une plateforme web moderne, bilingue (FR / EN) et responsive conçue pour présenter mes projets web et mobile, mes expériences et mon CV.

> **Site déployé :** [ranto.is-a.dev](https://ranto.is-a.dev/)

---

## 🛠 Stack technique

* **Framework :** [Next.js 15](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
* **Langage :** [TypeScript](https://www.typescriptlang.org/)
* **Styling & Police :** [Tailwind CSS v4](https://tailwindcss.com/) & Quicksand (`next/font/google`)
* **Internationalisation :** [next-intl](https://next-intl.dev/) (Français / Anglais)
* **Animations :** [Framer Motion](https://www.framer.com/motion/)
* **Composants UI :** [Shadcn/ui](https://ui.shadcn.com/) & [Lucide React](https://lucide.dev/)
* **Contact & Sécurité :** [EmailJS](https://www.emailjs.com/), [reCAPTCHA](https://www.google.com/recaptcha/) & [Clerk](https://clerk.com/)

---

## ✨ Fonctionnalités clés

* **Bilingue (FR / EN) :** Changement de langue dynamique avec routage localisé via `next-intl`.
* **Dark Mode & Light Mode :** Interface adaptative avec bascule de thème via `next-themes`.
* **Projets Web & Mobile :** Mise en avant de **NET Service** (web & mobile avec aperçu interactif), **Fidio**, **Assistant IA (HIU 2025)**, **Tapakila**, **Skanova**, **Cycle-nao**, **Genereo** et **Analyse Météo ETL**.
* **Timeline Expériences & Formation :** Parcours professionnel, entrepreneurial et académique aligné avec le CV.
* **Formulaire de Contact Sécurisé :**
  * Authentification préalable requise via **Clerk** avant l'envoi.
  * Validation stricte des champs côté client avec **Zod** (`name`, `email`, `message`).
  * Vérification anti-bot via **Google reCAPTCHA** transmis à **EmailJS** (`g-recaptcha-response`).
  * Limitation anti-spam côté client (**2 messages maximum toutes les 24 h**).
* **Page CV dédiée :** Consultation et téléchargement du CV au format PDF.

---

## 🚀 Lancer le projet en local

```bash
npm install
npm run dev
```

Commandes utiles :

```bash
npm run lint
npm run build
```

---

## 👨‍💻 À propos de moi

Je suis **RAFALIMANANA Ranto Handraina**, développeur Full-Stack Web & Mobile et jeune entrepreneur (**fondateur de NET Service**), en **Licence en Développement Web à HEI Madagascar**, ancien stagiaire Front-End chez **Eray Digital** et lauréat du **Prix Coup de Cœur HIU 2025** (Front-End).

---

**Développé par RAFALIMANANA Ranto Handraina**

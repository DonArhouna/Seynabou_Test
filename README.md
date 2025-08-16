# PapsProject
# 📦 PAPS Gestion Stocks

Une application de gestion de stocks construite avec **FastAPI**, **Prisma**, **React**, **Vite** et **Tailwind CSS**.

---

## 🛠️ Technologies utilisées

- **Backend** : FastAPI + Prisma (Python)
- **Frontend** : React + Vite
- **UI Framework** : Tailwind CSS
- **Base de données** : PostgreSQL
- **API** : RESTful avec FastAPI

---

## ⚙️ Installation et lancement

### 1️⃣ Cloner le projet

```bash
git clone https://github.com/ton-utilisateur/paps-gestion-stocks.git
cd paps-gestion-stocks
cd backend 
Backend (FastAPI + Prisma)

Aller dans le dossier backend :

cd backend


Créer et activer un environnement virtuel :

Windows PowerShell :

python -m venv venv
.\venv\Scripts\Activate.ps1


Linux / Mac :

python -m venv venv
source venv/bin/activate


Installer les dépendances Python :

pip install -r requirements.txt


Installer Prisma CLI (Node.js requis) :

npm install -g prisma


Copier et configurer le fichier .env :

DATABASE_URL="postgresql://user:password@localhost:5432/paps_db"


Générer le client Prisma :

prisma generate


Appliquer les migrations (création des tables) :

prisma migrate dev --name init


Lancer le serveur FastAPI :

uvicorn app.main:app --reload


➡️ API disponible : http://localhost:8000/docs

Tester le backend (optionnel) :

pytest



Installer les dépendances :

npm install


Installer TailwindCSS (si pas déjà fait) :




2 Frontend Back-Office et frontend-back-office contient les meme installations

Aller dans le dossier :

cd frontend-back-office et frontend-back-office


Installer les dépendances :

npm install


Installer TailwindCSS :

npm install tailwindcss @tailwindcss/vite


Vérifier que src/index.css contient :

@import "tailwindcss";


Lancer le frontend back-office :

npm run dev

➡️ Disponible sur : http://localhost:5173
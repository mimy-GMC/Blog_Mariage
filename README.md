Blog API - Node.js / Express / TypeScript / MongoDB

API REST complète pour la gestion d'un blog. Elle inclut un système d'authentification robuste par JWT (Access et Refresh tokens avec révocation en base de données), la gestion des articles, des commentaires et des utilisateurs.

---

## Table des matières

- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Variables d'environnement](#-variables-denvironnement)
- [Structure du projet](#-structure-du-projet)
- [Lancer le projet](#-lancer-le-projet)
- [Endpoints de l'API](#-endpoints-de-lapi)
- [Sécurité et Authentification](#-sécurité-et-authentification)
- [Stack technique](#-stack-technique)

---

## Prérequis

- **Node.js** ≥ 18
- **npm** ou **yarn**
- Une base de données **MongoDB** (locale ou MongoDB Atlas)

---

## Installation

```bash
# Cloner le projet
git clone https://github.com/mimy-GMC/Blog_Mariage.git  
cd Blog_Mariage

# Installer les dépendances
npm install  
```

---

## Dépendances principales

```bash
npm install express mongoose dotenv bcrypt jsonwebtoken  
npm install -D typescript ts-node @types/express @types/node @types/bcrypt @types/jsonwebtoken nodemon  
```
---

## Variables d'environnement

Crée un fichier .env à la racine du projet :
```bash
# Serveur
PORT=3000

# Base de données
MONGODB_URI=mongodb://localhost:27017/blog_db

# JWT — Access token
JWT_SECRET=votre_secret_access_tres_securise
JWT_EXPIRES_IN=24h

# JWT — Refresh token
JWT_REFRESH_SECRET=votre_secret_refresh_tres_securise
JWT_REFRESH_EXPIRES_IN=7d
```

---

## Structure du projet

Architecture en couches claire : Routes → Controllers → Services → Repositories → Models.

src/  
├── configs/  
│   └── jwtConfig.ts  
├── controllers/  
│   ├── adminController.ts  
│   ├── authController.ts  
│   ├── blogController.ts  
│   ├── commentController.ts  
│   └── userController.ts  
├── databases/  
│   └── models/  
│       ├── adminModel.ts  
│       ├── blackListModel.ts  
│       ├── blogModel.ts  
│       ├── commentModel.ts  
│       └── userModel.ts  
├── middlewares/  
│   └── authMiddleware.ts  
├── repository/  
│   ├── adminRepository.ts  
│   ├── blogRepository.ts  
│   ├── commentRepository.ts  
│   └── userRepository.ts  
├── routes/  
│   ├── adminRoute.ts  
│   ├── authRoute.ts  
│   ├── blogRoute.ts  
│   ├── commentRoute.ts  
│   ├── indexRoute.ts  
│   └── userRoute.ts  
├── schemas/  
│   ├── adminSchema.ts  
│   ├── blackListSchema.ts  
│   ├── blogSchema.ts  
│   ├── commentSchema.ts  
│   └── userSchema.ts  
├── services/  
│   ├── adminService.ts  
│   ├── authService.ts  
│   ├── blackListService.ts  
│   ├── blogService.ts  
│   ├── commentService.ts  
│   └── userService.ts  
├── types/  
│   └── custom.d.ts  
├── utils/  
│   └── jwtUtil.ts  
└── server.ts  

---

## Lancer le projet

### Mode développement

npx ts-node-dev src/server.ts  
ou  
npx nodemon --exec ts-node src/server.ts  

### Mode production

npx tsc  
node dist/server.js  

Le serveur démarre sur http://localhost:3000 (ou le port défini dans .env).  
Base URL de l'API : http://localhost:3000/api  


---

## Sécurité et Authentification

Le projet utilise un système JWT complet avec les spécificités suivantes :

1. **Access et Refresh Tokens**  

    **Access Token :** Envoyé dans le header **Authorization: Bearer <token>**. Durée de vie courte (ex: 24h).

    **Refresh Token :** Utilisé pour obtenir un nouvel Access Token. Durée de vie longue (ex: 7 jours).

2. **Révocation (Blacklist MongoDB)**  
Lors d'un **logout**, les tokens (access et refresh) sont insérés dans une collection MongoDB blacklists.

    **TTL Index :** MongoDB supprime automatiquement les tokens de la blacklist lorsque leur date d'expiration est atteinte, évitant de surcharger la base.

    **Vérification :** Le middleware **AuthMiddleware** vérifie à chaque requête si le token fourni n'est pas dans la blacklist. Un token révoqué renvoie immédiatement une erreur **401 Token révoqué**.

3. **Refresh Token Rotation**  
Lors de l'appel à **/api/auth/refreshToken **:

    - Le serveur vérifie que le refresh token n'est pas blacklisté.

    - Il génère une nouvelle paire de tokens.

    - Il blackliste immédiatement l'ancien refresh token (sécurité anti-rejeu).

---

## Stack technique

Technologie          --> Rôle  
Node.js	             --> Runtime  
Express	             --> Framework HTTP  
TypeScript	         --> Typage statique  
MongoDB + Mongoose	 --> Base de données NoSQL  
JSON Web Token (JWT) --> Authentification  
bcrypt	             --> Hashage de mot de passe  
dotenv	             --> Gestion des variables d'env  

---

## Tester avec Postman

1. Faites un **POST /api/auth/login** avec les identifiants d'un admin pour obtenir l'accessToken.

2. Dans les autres requêtes, allez dans l'onglet **Auth > Bearer Token** et collez l'accessToken.

3. Pour tester la révocation (Logout) :
    - Faites un POST /api/auth/logout.

    - Réessayez d'utiliser le même **accessToken** sur une route protégée. Le serveur doit répondre **401 Token révoqué**.
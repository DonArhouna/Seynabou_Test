# Configuration Cloudinary pour l'Upload d'Images

## Variables d'environnement requises

Ajoutez les variables suivantes à votre fichier `.env` :

```env
# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=votre_nom_de_cloud
CLOUDINARY_API_KEY=votre_clé_api
CLOUDINARY_API_SECRET=votre_secret_api
```

## Comment obtenir ces valeurs

1. Allez sur [https://cloudinary.com](https://cloudinary.com)
2. Créez un compte ou connectez-vous
3. Allez dans votre Dashboard
4. Copiez les valeurs depuis "Account Details" :
   - **Cloud Name** : Le nom de votre cloud
   - **API Key** : Votre clé API
   - **API Secret** : Votre secret API

## Test de la configuration

Après avoir ajouté les variables, redémarrez votre serveur backend et testez l'upload d'une image pour une boutique.

## Fonctionnalités implémentées

- Upload automatique des logos de boutique vers Cloudinary
- Optimisation automatique des images (redimensionnement, compression)
- Stockage dans le dossier `boutiques/logos/`
- URL sécurisée HTTPS retournée pour l'affichage

## Sécurité

- Les images sont automatiquement optimisées et compressées
- Les URLs sont sécurisées (HTTPS)
- Les credentials sont stockés dans des variables d'environnement

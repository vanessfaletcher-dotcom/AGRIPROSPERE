# AGRIPROSPÈRE

Platform Next.js multilingue pour l’identité, le portefeuille, les demandes et l’administration d’AGRIPROSPÈRE.

## Développement

```powershell
npm install
npm run dev
```

## Configuration

Copiez `.env.example` vers `.env.local`, puis renseignez les valeurs approuvées.

- `SUPABASE_URL` / `SUPABASE_ANON_KEY` : accès public configuré.
- `SUPABASE_SERVICE_ROLE_KEY` : uniquement côté serveur, jamais dans le navigateur.
- `RESEND_API_KEY` : optionnel pour les notifications e-mail.
- `CONTACT_NOTIFICATION_EMAIL` : destinataire autorisé.

Appliquez `supabase/migrations/202612110001_initial.sql` dans le projet Supabase.

Les projets affichés publiquement ne sont pas inventés : aucune donnée de portefeuille n’est publiée par défaut.

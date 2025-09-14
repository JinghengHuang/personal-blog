# My personal blog

This is the source code for my own blogging project

## Starting up

```bash
npm run dev
```

Visit http://localhost:3000 to see web page

## Run unit test

```bash
npm run test
```

## DB initialization

1. Set up your own db and edit `.env` file with a `DATABASE_URL` property and have it point to your DB instance
2. Run `npx prisma migrate dev --name init` to set up DB
3. Run `npx prisma db seed` to seed DB with initial role data

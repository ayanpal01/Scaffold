### Module 1: The Foundation (Next.js)

```bash
npx create-next-app@latest .
```

### Module 2: Code Quality (Prettier & ESLint)

1.  Install Prettier and the bridge that makes it work with ESLint:
    ```bash
    npm install --save-dev prettier eslint-config-prettier
    ```
2.  Create a file named `.prettierrc` in your root folder and add this configuration:
    ```json
    {
      "semi": true,
      "singleQuote": true,
      "tabWidth": 2,
      "trailingComma": "es5"
    }
    ```
3.  Open your `.eslintrc.json` and add `"prettier"` to the `extends` array so they don't fight:
    ```json
    {
      "extends": ["next/core-web-vitals", "prettier"]
    }
    ```

### Module 3: Data Persistence (PostgreSQL & Prisma)

1.  Install the Prisma CLI:
    ```bash
    npm install prisma --save-dev
    ```
2.  Initialize Prisma for PostgreSQL:

    ```bash
    npx prisma init
    ```

3.  **`prisma/schema.prisma`**: This is the "Source of Truth" for your database structure.
4.  **.env**: This file stores your "secrets."

**Connecting to the Database:**
Open your `.env` file. You will see a `DATABASE_URL`. You need to replace the placeholder with your actual PostgreSQL connection string:
`postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public`

**Defining a Model:**
Inside `prisma/schema.prisma`, you define what your data looks like. For example:

```prisma
model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String?
}
```

Once you save that, you run:

```bash
npx prisma migrate dev --name init
```

This command translates your Prisma model into actual SQL tables in PostgreSQL.

---

### Summary Checklist for You:

1. [ ] Run `npx create-next-app@latest .`
2. [ ] Install Prettier and configure `.prettierrc`
3. [ ] Update `.eslintrc.json`
4. [ ] Run `npx prisma init`
5. [ ] Update `.env` with your Postgres credentials
6. [ ] Define a model in `schema.prisma` and run the migration.

How does that feel for a start? Would you like me to explain any of those specific commands in more detail before you start typing?

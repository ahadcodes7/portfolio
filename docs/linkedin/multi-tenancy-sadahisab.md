<!-- LinkedIn draft for /blog/multi-tenancy-sadahisab. Paste as a native post; edit freely. Not shipped with the site. -->

There are three common ways to keep customers' data apart in one product: a database per customer, a schema per customer, or one shared schema.

For Sadahisab, a POS & ERP used by 25 businesses, I chose the shared schema. Here's how it stays safe:

→ Every table carries a tenantId
→ The tenant comes from the verified auth token, never from the request
→ A Prisma client extension adds the tenant filter to every query, so no handler can forget it
→ Indexes lead with tenantId, so each business only touches its own slice of the data

What it buys: one migration and one rollout for every tenant, low running cost, and onboarding that's just a new row.
What it costs: the guard is a single point of failure, so it lives in one place and gets tested.

Full write-up with the trade-offs: https://abdulahad.me/blog/multi-tenancy-sadahisab

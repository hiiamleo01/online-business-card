BSTAR Fortune prototype • v17

Vercel
Keep bstarcny.html, bstarcny/ and vercel.json together at the project root.
If vercel.json already exists, merge the included rewrite before any catch-all rule. Preserve other project settings, routes and unrelated pages. Redeploy the project and open /bstarcny.html.

The page posts to /bstarcny/api/fortune. Vercel forwards only that path to the public BSTAR prototype. Keep that prototype online and public. Both sites use the same draw records. The copy of api/fortune.ts is the optional standalone adapter from the previous version. The rewrite handles Vercel requests directly, so there is no need to deploy a root api folder. No SQLite files or credentials belong in the website directory.

Local testing
For a separate local database use Node.js 24 and run npm --prefix bstarcny start from the folder containing bstarcny.html. Open http://127.0.0.1:8080/bstarcny.html. The default local database is ~/.bstar-cny-2027/demo.sqlite. Set DB_PATH to an absolute path outside the website to reuse an existing SQLite database. Directly opening bstarcny.html uses separate browser storage. A plain static server cannot run Vercel rewrites.

Prototype only
The allowlisted names are for testing. A username alone does not prove account ownership. All rewards are simulated and codes have no cash value.

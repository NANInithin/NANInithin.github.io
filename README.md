# Nithin Sai Kumar Kopparapu

The personal portfolio and tools directory are separate static sites.

| Address | Source and hosting |
| --- | --- |
| `naninithin.me` | `index.html`, `css/resume.css`, and `Assets/` on the existing GitHub Pages site |
| `build.naninithin.me` | `showcase/` on a separate static site |
| `agentquantix.naninithin.me` and `agentvoca.naninithin.me` | Existing product sites linked from the directory |
| `agentmilieu.naninithin.me` | Redirect to `build.naninithin.me/agentmilieu/` once attached to the directory host |

## Preview

Run `python -m http.server 8000` from the repository root. Open
`http://localhost:8000/` for the résumé and `http://localhost:8000/showcase/`
for the tools directory. Both sites render without a build step.

## Publish the tools directory

The apex uses the existing GitHub Pages branch deployment. Jekyll excludes
`showcase/` from that build.

For a separate deployment with the current DNS provider, connect a Cloudflare
Pages project to this repository. Leave the root directory at the repository
root, leave the build command blank, and set the output directory to
`showcase`. [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)

Attach `build.naninithin.me` in the Pages project's custom domains. At the DNS
provider, add a CNAME for `build` pointing to the project's `pages.dev`
hostname. For the AgentMilieu redirect, attach `agentmilieu.naninithin.me` to
the same project and replace its existing A record with a CNAME to that Pages
hostname after confirming the directory and project page load. The Pages
worker in `showcase/_worker.js` serves the directory and redirects the
AgentMilieu hostname to its project page.
[Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
[Pages worker setup](https://developers.cloudflare.com/pages/functions/advanced-mode/)

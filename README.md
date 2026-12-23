# Nithin Sai Kumar Kopparapu

The personal portfolio and tools directory are separate static sites.

| Address | Source and hosting |
| --- | --- |
| `naninithin.me` | `index.html`, `css/resume.css`, and `Assets/` on the existing GitHub Pages site |
| `build.naninithin.me` | `showcase/` publishes to the separate [Builds repository](https://github.com/NANInithin/build) on GitHub Pages |
| `agentquantix.naninithin.me`, `agentmilieu.naninithin.me`, and `agentvoca.naninithin.me` | Existing product sites linked from the directory |

## Preview

Run `python -m http.server 8000` from the repository root. Open
`http://localhost:8000/` for the résumé and `http://localhost:8000/showcase/`
for the tools directory. Both sites render without a build step.

## Publish the tools directory

The apex uses the existing GitHub Pages branch deployment. Jekyll excludes
`showcase/` from that build. Commit directory updates here, then publish its
subtree to the separate Pages repository.

```sh
git subtree push --prefix=showcase https://github.com/NANInithin/build.git main
```

The Builds repository publishes from the root of `main`. Its `CNAME` sets
the custom domain, and the DNS record for `build` points to
`naninithin.github.io.`.
[GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

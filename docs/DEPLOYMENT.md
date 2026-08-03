# Deployment

GitHub Actions builds `dist` and deploys it with the official Pages actions. In repository Settings → Pages, select **GitHub Actions** as the source. Production uses `site=https://basriakkaya.github.io` and `base=/kagedork`. A custom-domain migration requires changing the central site/base configuration, canonical origin, robots sitemap, manifest paths, and repository Pages settings. Roll back by reverting the faulty commit and rerunning Deploy.

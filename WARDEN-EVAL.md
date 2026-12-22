# Warden practice fork

A fork of [vozzen/inisync](https://github.com/vozzen/inisync), used only to test Warden
(an agent that fixes breaking changes in major dependency upgrades). The default branch `eval-base`
is upstream at `1c67e6e254ed2363bd42c9f7ba893b57308a8e77`, the commit before the maintainer upgraded `chokidar`. Renovate
proposes that upgrade; Warden's fixes and pull requests stay inside this fork. The upstream project
and its licence are unchanged; see the original repository for the real history.

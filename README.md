# hello--world--ollama--2026

https://docs.ollama.com/quickstart

* library https://ollama.com/search?o=newest
* 

```
brew install ollama

Inspect the formula dependency plan before installing with `brew install --ask`.
Enable ask mode by setting `HOMEBREW_ASK=1`.
Hide these hints with `HOMEBREW_NO_ENV_HINTS=1` (see `man brew`).
==> Fetching downloads for: ollama
✔︎ Bottle Manifest ollama (0.24.0)                                                                                                             Downloaded   13.9KB/ 13.9KB
✔︎ Bottle Manifest mlx (0.31.2)                                                                                                                Downloaded    9.1KB/  9.1KB
✔︎ Bottle Manifest mlx-c (0.6.0_2)                                                                                                             Downloaded    9.1KB/  9.1KB
✔︎ Bottle mlx-c (0.6.0_2)                                                                                                                      Downloaded  185.7KB/185.7KB
✔︎ Bottle ollama (0.24.0)                                                                                                                      Downloaded   13.7MB/ 13.7MB
✔︎ Bottle mlx (0.31.2)                                                                                                                         Downloaded   53.0MB/ 53.0MB
==> Installing dependencies for ollama: mlx and mlx-c
==> Installing ollama dependency: mlx
==> Pouring mlx--0.31.2.arm64_tahoe.bottle.tar.gz
🍺  /opt/homebrew/Cellar/mlx/0.31.2: 438 files, 178.7MB
==> Installing ollama dependency: mlx-c
==> Pouring mlx-c--0.6.0_2.arm64_tahoe.bottle.tar.gz
🍺  /opt/homebrew/Cellar/mlx-c/0.6.0_2: 40 files, 880.5KB
==> Installing ollama
==> Pouring ollama--0.24.0.arm64_tahoe.bottle.tar.gz
==> Caveats
To start ollama now and restart at login:
brew services start ollama
Or, if you don't want/need a background service you can just run:
OLLAMA_FLASH_ATTENTION="1" OLLAMA_KV_CACHE_TYPE="q8_0" /opt/homebrew/opt/ollama/bin/ollama serve
==> Summary
🍺  /opt/homebrew/Cellar/ollama/0.24.0: 10 files, 37.8MB



OLLAMA_FLASH_ATTENTION="1" OLLAMA_KV_CACHE_TYPE="q8_0" /opt/homebrew/opt/ollama/bin/ollama serve

ollama run qwen3.5:4b-mlx

```


https://ollama.com/library/qwen3.5:4b-mlx


https://docs.ollama.com/api/

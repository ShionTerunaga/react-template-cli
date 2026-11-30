# TanStack Start + Vanilla Extract

TanStack Startで3種類のデータ取得を比較するテンプレートです。PokeAPIを同じUIへ表示します。

## ページ

- `/react-fetch`: Reactの`useEffect`から同一オリジンのServer Routeを通常の`fetch`で取得
- `/ssr`: Route loaderからserver functionを呼び出してSSR
- `/tanstack-query`: Route loaderでTanStack Queryへ事前取得し、SSR結果をhydrate

外部APIのURLはブラウザへ公開しません。`.env`の`API_KEY`と`POKEMON_API_URL`をserver functionとServer Routeだけが読み取ります。

## セットアップ

```bash
pnpm install
pnpm dev
```

本番build、型チェック、テストは次のコマンドで実行できます。

```bash
pnpm build
pnpm typecheck
pnpm test
```

## ソース構造

`template/tanstack-router/vanilla-extract`と同じく、機能単位で`model`、`service`、`hooks`、`components`を分けています。

```text
src/
├── components/
├── features/
│   └── pokemon/
├── lib/ui/
├── pages/
├── routes/
├── services/
└── shared/
```

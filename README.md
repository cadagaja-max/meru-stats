# MERU STATS v1.6

2026-12-16 / PERSONAL OS 初回連携準備版

- app-info.json を新設。appId: meru-stats、dataSchemaVersion: 1（既存 meru-stats-1 の識別番号）。
- 既存の販売・残高・集計・取込・復元・AI機能、保存キー meru-stats-v1 と JSON バックアップ形式を維持。
- 管理の版表示と使い方を更新。Service Worker のキャッシュを v1.6 に更新し、対象範囲をアプリ内に限定。
- 初回は現行版に app-info.json がないため PERSONAL OS v2.1 の AUTOMATION で差分確認できない。GitHub で初回のみ手動更新が必要。母艦からの正式公開・データ自動同期は未実装。
- 上書き: index.html, sw.js。追加: app-info.json, README.md。その他４ファイルは同一。
- 更新前に各端末で管理→JSONバックアップを取得し、販売件数と累計を確認。更新後に同じ値・管理の v1.6 表示を確認。
- 構文検査および旧版との JavaScript VM 比較（合成データ、保存キー、売上・残高、バックアップ、８画面生成）実施。ブラウザのローカル HTTP 起動は環境制限で未完了。公開版・iOS実機・キャッシュ切替・Drive実接続は未確認。
- 旧版ソースは元の meru-stats-main.zip（取得時点のコミット 5e21b1b8c00c7133d8ed5ea70be7a6937c86936b）。公開中の HEAD との一致は未確認。

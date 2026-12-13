# App 安装包目录

把要提供下载的安装包直接放在这个文件夹里，文件名与 `index.html` 中对应按钮的 `href` 保持一致即可：

```
downloads/
├── ledger-android-v2.1.0.apk
├── focus-android-v1.4.2.apk
└── sticky-windows-v0.9.3.zip
```

如果要改版本号或文件名，请同步修改 `index.html` 中「App 下载」区块里的：

```html
<a class="btn btn-primary btn-sm" href="downloads/ledger-android-v2.1.0.apk" download>
```

> 提示：GitHub 单个文件超过 100 MB 时建议改用 GitHub Releases 托管安装包，
> 然后把按钮的 `href` 换成 Releases 中资产的下载直链（例如
> `https://github.com/用户名/仓库名/releases/download/v2.1.0/app.apk`）。

## 打包前检查清单

- [ ] APK 已签名（`build.gradle` 中使用 release 签名配置，而不是 debug key）
- [ ] 包名、版本号（`versionCode` / `versionName`）已递增
- [ ] 安装包体积与页面中的「文件大小」一致
- [ ] 已计算校验值，便于用户验证，例如：

```powershell
Get-FileHash .\ledger-android-v2.1.0.apk -Algorithm SHA256
```

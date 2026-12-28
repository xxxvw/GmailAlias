# Gmail Alias

Gmail Alias 是一个纯静态的 Gmail 别名生成器，用于快速生成和检测 Gmail 点号别名、加号别名以及综合别名。项目无需后端服务，所有计算、复制和导出都在浏览器本地完成。

## 界面预览

![Gmail Alias 界面预览](screenshots/interface-preview.png)

## 功能特性

- Gmail 加号别名生成：基于 `+tag` 生成可用于分类、过滤和来源追踪的邮箱别名。
- Gmail 点号别名生成：基于 Gmail 忽略用户名点号的规则生成点号别名。
- 规范化检测：检测 `gmail.com`、`googlemail.com`、点号和加号标签是否会归并到同一个地址。
- 综合别名模式：组合基础地址、点号样例和加号标签，快速生成完整别名列表。
- 复制与导出：支持单条复制、批量复制和 CSV 导出。
- 本地隐私保护：邮箱地址和生成结果不会上传到服务器。
- 多语言支持：内置 English、简体中文、繁体中文、日本语、한국어、Deutsch、Français、Italiano、Русский。
- 主题切换：支持浅色、深色和跟随系统主题。
- 响应式布局：适配桌面端、平板和移动端。

## 在线部署

这是一个纯前端静态项目，可以部署到任意静态站点托管平台，例如：

- GitHub Pages
- Cloudflare Pages
- Vercel
- Netlify
- Nginx / Caddy / Apache 静态目录

部署时只需要托管以下文件：

```text
index.html
styles.css
script.js
logo.svg
```

## 本地运行

推荐通过本地端口访问，避免浏览器在 `file://` 环境下限制剪贴板、模块或部分 Web API。

使用 Python：

```bash
python -m http.server 5173
```

然后访问：

```text
http://127.0.0.1:5173/
```

也可以使用任意静态服务器，例如：

```bash
npx serve . -l 5173
```

## 目录结构

```text
.
├── index.html    # 页面结构和静态内容
├── styles.css    # UI 样式、响应式布局、主题样式
├── script.js     # 别名生成、规范化检测、i18n、复制和导出逻辑
├── logo.svg      # 网站图标
├── screenshots/  # README 界面截图
└── README.md     # 项目说明文档
```

## 使用说明

1. 输入一个 `@gmail.com` 或 `@googlemail.com` 邮箱地址。
2. 选择工具模式：加号别名、点号别名、规范化检测或综合别名。
3. 点击生成或检测按钮。
4. 点击单条结果复制，或使用“复制全部”和“下载 CSV”导出结果。

## Gmail 别名规则说明

Gmail 会忽略用户名中的点号。例如：

```text
alex.jordan@gmail.com
alexjordan@gmail.com
```

在 Gmail 中通常会归并到同一个收件箱。

Gmail 也支持加号标签。例如：

```text
alexjordan+shopping@gmail.com
alexjordan+newsletter@gmail.com
```

这些地址仍会投递到原邮箱，但可以用于过滤规则、来源追踪、注册测试和邮件分类。

## 隐私说明

本项目没有后端接口，不会上传、存储或分析用户输入的邮箱地址。所有别名生成、规范化检测、复制和 CSV 导出都在浏览器本地完成。

浏览器本地存储仅用于保存主题和语言偏好。

## 浏览器支持

推荐使用现代浏览器：

- Chrome / Edge
- Firefox
- Safari

复制功能依赖浏览器剪贴板 API。如果浏览器阻止剪贴板访问，可以手动选中结果复制。

## 开发说明

项目目前不依赖构建工具和包管理器，直接编辑静态文件即可：

- 修改页面内容：编辑 `index.html`
- 修改样式：编辑 `styles.css`
- 修改功能逻辑或多语言文案：编辑 `script.js`

修改后刷新本地页面即可查看效果。

## 免责声明

Gmail 是 Google LLC 的商标。本项目是一个独立的开源工具，与 Google LLC 没有关联、认可或赞助关系。

## License

本项目基于 [MIT License](LICENSE) 开源。

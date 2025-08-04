# 生日纪念网站部署指南

## 项目介绍
这是一个为30岁生日创建的纪念网站，包含时光轴、照片墙、情书和生日祝福等功能。

## 部署到GitHub Pages步骤

### 1. 准备工作
确保您已安装:
- Node.js (v14+) 和 pnpm
- Git
- GitHub账号和已创建名为"chun123"的仓库

### 2. 本地设置
```bash
# 克隆仓库
git clone https://github.com/您的GitHub用户名/chun123.git
cd chun123

# 安装依赖
pnpm install
```

### 3. 配置Git
```bash
# 设置Git用户信息
git config --global user.name "您的GitHub用户名"
git config --global user.email "您的GitHub邮箱"

# 添加远程仓库
git remote add origin https://github.com/您的GitHub用户名/chun123.git
```

### 4. 提交代码
```bash
# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit - birthday memorial website"

# 推送到GitHub
git push -u origin main
```

### 5. 部署到GitHub Pages
```bash
# 构建并部署
pnpm run build && pnpm run deploy
```

### 6. 配置GitHub Pages
1. 访问您的GitHub仓库: https://github.com/您的GitHub用户名/chun123
2. 点击"Settings" -> "Pages"
3. 在"Source"部分，确保选择:
   - Branch: gh-pages
   - Folder: / (root)
4. 点击"Save"

### 7. 访问您的网站
部署完成后，您的网站将在以下地址可用:
https://您的GitHub用户名.github.io/chun123/

## 常见问题解决

### 部署失败
- 确保gh-pages已安装: `pnpm add -D gh-pages`
- 检查package.json中的部署路径是否正确
- 验证GitHub仓库名称是否为"chun123"

### 页面显示404
- 等待几分钟，部署可能需要时间生效
- 检查GitHub Pages设置中的分支是否为gh-pages
- 确认部署命令是否成功执行

## 本地开发
```bash
# 启动开发服务器
pnpm dev
```
访问: http://localhost:3000
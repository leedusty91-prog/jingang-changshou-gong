# 炁 • 金刚长寿功跟练助手 (Qigong Assistant)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Platform: Android](https://img.shields.io/badge/Platform-Android-brightgreen.svg)](https://developer.android.com)

一款专为**中老年人**打造的极简、无广告、纯净离线的金刚功与长寿功跟练 Android 手机应用。本应用在设计上追求极致的易用性与禅意美学，免去一切繁琐的操作，让长辈能够一键开启健康养生之旅。

---

## 📸 应用界面预览

以下是应用的主界面截图。界面采用了**温润柔和的宣纸白**作为背景，搭配**东方美学的红蓝卡片**和**磨砂玻璃质感的播放控制按钮**，确保长辈在使用时既能看清，又觉得典雅大方：

<p align="center">
  <img src="screenshots/preview.png" alt="金刚长寿功跟练助手界面截图" width="360" style="border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.15);" />
</p>

---

## ✨ 核心特色与设计理念

### 1. 极致简捷的「零阻碍」交互 (Elderly-First UX)
* **无多级菜单**：打开应用就是全部内容，没有任何弹窗、广告、注册或多余的子页面。
* **巨大触控目标**：精心设计的 `90px` 超大圆形播放/暂停控制按钮，极其方便长辈在运动中点击。
* **纯图标表达**：去除复杂的文字说明，使用清晰的矢量 SVG 播放/暂停图标，符合直觉。

### 2. 禅意现代美学 (Harmonious Zen Aesthetics)
* **书法大字**：头部标题与卡片标题采用经典的**思源宋体（Noto Serif SC）**，呈现浓郁的传统文化底蕴。
* **国风红蓝配色**：
  * **金刚功（属阳，宜上午练）**：采用柔和深邃的**朱砂红**主题，引导朝气蓬勃的练习氛围。
  * **长寿功（属阴，宜下午/傍晚练）**：采用深沉静谧的**黛青蓝**主题，引导心神合一的安静练习。
* **磨砂玻璃按钮 (Glassmorphism)**：播放控制按钮背景采用超现代的白玻璃半透明磨砂质感，搭配高对比的内部微动效，高级感十足。

### 3. 智能跟练体验 (Smart Practicing Features)
* **独占播放控制**：智能检测播放状态，开启金刚功时自动暂停长寿功，反之亦然。一次只专注于一个视频。
* **重力感应横屏满屏**：当长辈将手机打横时，应用会自动感知并切换至**满屏全屏无黑边播放**，手机立起时自动恢复，极其智能。
* **屏幕常亮防息屏 (Screen Wake Lock)**：在练习过程中，应用会自动锁定屏幕避免自动息屏，确保半小时的跟练连贯流畅。
* **去水印高清内置视频**：通过 FFmpeg 高级去水印算法剔除了原视频的所有 Bilibili 水印和遮挡，内置于 App 中。**100% 离线使用，无网、在公园也能练**。

---

## 🛠️ 技术架构

本应用基于现代前端栈与 Native 桥接框架构建，拥有极高的渲染性能与极其小巧的体积：
* **Core**: 原生极其轻量且零依赖的 HTML5 + Vanilla JS + CSS3，保持高效的重绘与渲染性能。
* **Native Wrap**: [Capacitor CLI v6](https://capacitorjs.com/) 将 Web 工程无缝打包成 Android App，直接调用原生 APIs。
* **Lock Screen**: W3C Screen Wake Lock API 结合 Native WebView 防止设备息屏。
* **Orientation API**: 监测视口宽高比，动态拉起原生全屏控制器。

---

## ⚙️ 本地开发与预览

在电脑上进行页面预览和开发调试：

1. **安装依赖**：
   ```bash
   npm install
   ```

2. **启动本地开发预览服务器**：
   ```bash
   npm start
   ```
   * 启动后，在浏览器中打开：[http://localhost:3000](http://localhost:3000) 进行效果预览。
   * 您可以按 `F12` 并切换为**手机模拟器视图**（例如 `390x844`），即可体验与手机完全一致的布局。

3. **同步 Capacitor 平台资源**：
   ```bash
   npm run cap:sync
   ```

---

## 📦 Android 安装包构建 (APK)

如果您需要在 Android 设备上编译并安装：

1. **打开原生 Android 项目**：
   * 使用 **Android Studio** 打开 `./android` 文件夹。
2. **构建签名 APK**：
   * 在 Android Studio 中点击 `Build` -> `Build Bundle(s) / APK(s)` -> `Build APK(s)`。
   * 或者使用 Gradle 命令行编译：
     ```bash
     cd android && ./gradlew assembleDebug
     ```
3. **获取安装包**：
   * 编译完成后，即可在项目根目录下找到编译好的 `金刚长寿功_极简老年版.apk` 安装包。

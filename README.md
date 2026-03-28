# Fitness App UI - React Native & Expo

![App Preview](./screenshot.jpeg)

A striking, premium dark-themed mobile UI for a fitness and workout tracking application. Built completely from scratch using **React Native**, **Expo Router**, and modern UI techniques, this project faithfully replicates a high-end Dribbble-style UI design.

This repository is **open-source** and ready to be used as a starter template for your next fitness, health, or tracking app!

## 🚀 Features

*   **Home Dashboard**: A sleek profile header, scrollable filter pills, and a large Hero Card detailing current progress using an overlapping transparent image and custom circular SVG progress rings.
*   **Activity & Analytics**: An intricate analytics screen containing:
    *   A custom 270-degree radial SVG progress arc that properly scales tick marks for uncompleted sections.
    *   Goal tracking pills with custom border highlighting.
    *   A beautiful, smoothly curving bezier Line Chart (`react-native-chart-kit`) with selective highlight points and translucent overlay blocks.
*   **Workouts Feed**: A list of highly stylized workout cards (Upper Body, Lower Body, Full Body) that use an ingenious absolute-positioning CSS cutout hack to merge white circular duration badges seamlessly into the cards.
*   **Dark Mode Native**: A curated `#0A0A09` background palette utilizing deeply nested translucent elements for that modern glass and neon aesthetic.

## 🛠️ Tech Stack

*   **Framework**: [React Native](https://reactnative.dev/)
*   **Toolchain**: [Expo](https://expo.dev/) (with Expo Router)
*   **Networking/Icons**: `@expo/vector-icons` (Ionicons)
*   **Visuals**: `react-native-svg` (for custom arcs/rings)
*   **Charts**: `react-native-chart-kit`
*   **Gradients**: `expo-linear-gradient`

## 📦 Installation & Usage

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/fitness-ui-mobile.git
   cd fitness-ui-mobile
   ```

2. **Install dependencies**
   Make sure you have Node.js installed.
   ```bash
   npm install
   ```
   *or if you use yarn:*
   ```bash
   yarn install
   ```

3. **Start the Expo Development Server**
   ```bash
   npx expo start
   ```

4. **View the App**
   *   Press `i` in the terminal to open in an **iOS Simulator**.
   *   Press `a` to open in an **Android Emulator**.
   *   Scan the QR code with your physical phone using the **Expo Go** app (available on iOS and Android).

## 💡 How We Built The Complex UI Elements

*   **The Top-Right Card Cutouts**: To achieve the seamless illusion of a workout card wrapping around a corner circle, we used standard React Native `View`s with `overflow: 'hidden'`. By pinning a white circle to the corner (`top: -4`, `right: -4`) and giving it a thick black border identical to the screen's background color, it looks identical to an inverted border-radius SVG clipping path, but is massively more performant.
*   **270-Degree Arc Rings**: Rather than using simple border-widths, the Activity Ring builds pure mathematical SVG `<Path>` inputs. It accurately strokes active lines while masking the background track to draw thick, individual radial tick-marks pointing directly toward the center.

## 📄 License

This project is licensed under the [MIT License](LICENSE). You are completely free to use, modify, and distribute this template for both personal and commercial projects.

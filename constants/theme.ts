/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// Solid CTA buttons always use this exact blue in both themes, paired with
// white text — never swap this for `tint`, which is intentionally lighter
// in dark mode and would make white button text unreadable.
const primary = '#2F6FE4';

const tintColorLight = primary;
const tintColorDark = '#5B9DFF';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#FFFFFF',
    surface: '#EAF4FF',
    border: '#CFE3F7',
    tint: tintColorLight,
    primary,
    onPrimary: '#FFFFFF',
    icon: '#5C7A99',
    tabIconDefault: '#5C7A99',
    tabIconSelected: tintColorLight,
    danger: '#C0392B',
    dangerSurface: '#FDECEC',
    warning: '#B9770E',
    warningSurface: '#FEF3E2',
    success: '#1E8449',
    successSurface: '#EAF7EE',
  },
  dark: {
    text: '#ECEDEE',
    background: '#0F1720',
    surface: '#1A2532',
    border: '#2E3D4E',
    tint: tintColorDark,
    primary,
    onPrimary: '#FFFFFF',
    icon: '#8FA6BD',
    tabIconDefault: '#8FA6BD',
    tabIconSelected: tintColorDark,
    danger: '#FF6B5B',
    dangerSurface: '#3A2222',
    warning: '#F5B84E',
    warningSurface: '#3A2E16',
    success: '#4ADE80',
    successSurface: '#173321',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

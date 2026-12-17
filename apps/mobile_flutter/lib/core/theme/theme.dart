// IntelCore Flutter App - Theme Constants
// Mirrors the web app's metallic/primary color system

import 'package:flutter/material.dart';

class IntelCoreColors {
  // Primary Blues
  static const Color primary50 = Color(0xFFF0F7FF);
  static const Color primary100 = Color(0xFFE0EFFF);
  static const Color primary200 = Color(0xFFBAE0FD);
  static const Color primary300 = Color(0xFF7CC8FC);
  static const Color primary400 = Color(0xFF36AAF8);
  static const Color primary500 = Color(0xFF0C90E9);
  static const Color primary600 = Color(0xFF0072C7);
  static const Color primary700 = Color(0xFF015AA2);
  static const Color primary800 = Color(0xFF064D85);
  static const Color primary900 = Color(0xFF0B416E);
  static const Color primary950 = Color(0xFF07294A);

  // Metallic Grays
  static const Color metallic50 = Color(0xFFF8FAFC);
  static const Color metallic100 = Color(0xFFF1F5F9);
  static const Color metallic200 = Color(0xFFE2E8F0);
  static const Color metallic300 = Color(0xFFCBD5E1);
  static const Color metallic400 = Color(0xFF94A3B8);
  static const Color metallic500 = Color(0xFF64748B);
  static const Color metallic600 = Color(0xFF475569);
  static const Color metallic700 = Color(0xFF334155);
  static const Color metallic800 = Color(0xFF1E293B);
  static const Color metallic900 = Color(0xFF0F172A);
  static const Color metallic950 = Color(0xFF020617);

  // Semantic Colors
  static const Color success500 = Color(0xFF22C55E);
  static const Color success600 = Color(0xFF16A34A);
  static const Color warning500 = Color(0xFFF59E0B);
  static const Color error500 = Color(0xFFEF4444);
  static const Color error600 = Color(0xFFDC2626);
  static const Color info500 = Color(0xFF3B82F6);

  // WhatsApp Green
  static const Color whatsapp = Color(0xFF25D366);
  static const Color whatsappDark = Color(0xFF1EB955);

  // Purple for TOTP
  static const Color purple = Color(0xFF8B5CF6);
  static const Color purpleLight = Color(0xFFEDE9FE);

  // Gradients
  static const LinearGradient primaryGradient = LinearGradient(
    colors: [primary500, primary700],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient premiumGradient = LinearGradient(
    colors: [primary500, primary700, Color(0xFF7C3AED)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient meshGradient = LinearGradient(
    colors: [primary500, primary400, primary600],
    stops: [0.0, 0.5, 1.0],
    begin: Alignment(0.4, -0.2),
    end: Alignment(-0.4, 1.2),
  );
}

class IntelCoreSpacing {
  static const double xs = 4.0;
  static const double sm = 8.0;
  static const double md = 16.0;
  static const double lg = 24.0;
  static const double xl = 32.0;
  static const double xxl = 48.0;
}

class IntelCoreRadius {
  static const double sm = 8.0;
  static const double md = 12.0;
  static const double lg = 16.0;
  static const double xl = 24.0;
  static const double full = 9999.0;
}

class IntelCoreShadows {
  static const List<BoxShadow> metallic = [
    BoxShadow(
      color: Color(0x1A0C90E9),
      blurRadius: 6,
      offset: Offset(0, 4),
    ),
    BoxShadow(
      color: Color(0x0F0C90E9),
      blurRadius: 4,
      offset: Offset(0, 2),
    ),
  ];

  static const List<BoxShadow> metallicLg = [
    BoxShadow(
      color: Color(0x1A0C90E9),
      blurRadius: 15,
      offset: Offset(0, 10),
    ),
    BoxShadow(
      color: Color(0x0D0C90E9),
      blurRadius: 6,
      offset: Offset(0, 4),
    ),
  ];

  static const List<BoxShadow> metallicXl = [
    BoxShadow(
      color: Color(0x1A0C90E9),
      blurRadius: 25,
      offset: Offset(0, 20),
    ),
    BoxShadow(
      color: Color(0x0A0C90E9),
      blurRadius: 10,
      offset: Offset(0, 10),
    ),
  ];

  static const List<BoxShadow> glow = [
    BoxShadow(
      color: Color(0x4D0C90E9),
      blurRadius: 20,
      spreadRadius: 0,
    ),
  ];

  static const List<BoxShadow> glass = [
    BoxShadow(
      color: Color(0x1A0C90E9),
      blurRadius: 32,
      spreadRadius: 0,
    ),
  ];
}

class IntelCoreTextStyles {
  static const TextStyle displayLarge = TextStyle(
    fontSize: 56,
    fontWeight: FontWeight.w800,
    height: 1.1,
    letterSpacing: -1.5,
    color: IntelCoreColors.metallic900,
  );

  static const TextStyle displayMedium = TextStyle(
    fontSize: 44,
    fontWeight: FontWeight.w800,
    height: 1.1,
    letterSpacing: -1.0,
    color: IntelCoreColors.metallic900,
  );

  static const TextStyle displaySmall = TextStyle(
    fontSize: 36,
    fontWeight: FontWeight.w700,
    height: 1.2,
    letterSpacing: -0.5,
    color: IntelCoreColors.metallic900,
  );

  static const TextStyle headlineLarge = TextStyle(
    fontSize: 32,
    fontWeight: FontWeight.w700,
    height: 1.2,
    color: IntelCoreColors.metallic900,
  );

  static const TextStyle headlineMedium = TextStyle(
    fontSize: 28,
    fontWeight: FontWeight.w700,
    height: 1.3,
    color: IntelCoreColors.metallic900,
  );

  static const TextStyle headlineSmall = TextStyle(
    fontSize: 24,
    fontWeight: FontWeight.w600,
    height: 1.3,
    color: IntelCoreColors.metallic900,
  );

  static const TextStyle titleLarge = TextStyle(
    fontSize: 22,
    fontWeight: FontWeight.w600,
    height: 1.4,
    color: IntelCoreColors.metallic900,
  );

  static const TextStyle titleMedium = TextStyle(
    fontSize: 18,
    fontWeight: FontWeight.w600,
    height: 1.4,
    color: IntelCoreColors.metallic900,
  );

  static const TextStyle titleSmall = TextStyle(
    fontSize: 16,
    fontWeight: FontWeight.w600,
    height: 1.5,
    color: IntelCoreColors.metallic900,
  );

  static const TextStyle bodyLarge = TextStyle(
    fontSize: 16,
    fontWeight: FontWeight.w400,
    height: 1.6,
    color: IntelCoreColors.metallic700,
  );

  static const TextStyle bodyMedium = TextStyle(
    fontSize: 14,
    fontWeight: FontWeight.w400,
    height: 1.6,
    color: IntelCoreColors.metallic600,
  );

  static const TextStyle bodySmall = TextStyle(
    fontSize: 12,
    fontWeight: FontWeight.w400,
    height: 1.5,
    color: IntelCoreColors.metallic500,
  );

  static const TextStyle labelLarge = TextStyle(
    fontSize: 14,
    fontWeight: FontWeight.w500,
    height: 1.5,
    color: IntelCoreColors.metallic700,
  );

  static const TextStyle labelMedium = TextStyle(
    fontSize: 12,
    fontWeight: FontWeight.w500,
    height: 1.5,
    color: IntelCoreColors.metallic600,
  );
}

ThemeData intelCoreLightTheme() {
  return ThemeData(
    useMaterial3: true,
    brightness: Brightness.light,
    colorScheme: ColorScheme.light(
      primary: IntelCoreColors.primary500,
      onPrimary: Colors.white,
      secondary: IntelCoreColors.primary400,
      onSecondary: Colors.white,
      tertiary: IntelCoreColors.primary700,
      onTertiary: Colors.white,
      error: IntelCoreColors.error500,
      onError: Colors.white,
      surface: Colors.white,
      onSurface: IntelCoreColors.metallic900,
      surfaceContainerHighest: IntelCoreColors.metallic50,
      outline: IntelCoreColors.metallic200,
    ),
    scaffoldBackgroundColor: IntelCoreColors.metallic50,
    fontFamily: 'Inter',
    textTheme: const TextTheme(
      displayLarge: IntelCoreTextStyles.displayLarge,
      displayMedium: IntelCoreTextStyles.displayMedium,
      displaySmall: IntelCoreTextStyles.displaySmall,
      headlineLarge: IntelCoreTextStyles.headlineLarge,
      headlineMedium: IntelCoreTextStyles.headlineMedium,
      headlineSmall: IntelCoreTextStyles.headlineSmall,
      titleLarge: IntelCoreTextStyles.titleLarge,
      titleMedium: IntelCoreTextStyles.titleMedium,
      titleSmall: IntelCoreTextStyles.titleSmall,
      bodyLarge: IntelCoreTextStyles.bodyLarge,
      bodyMedium: IntelCoreTextStyles.bodyMedium,
      bodySmall: IntelCoreTextStyles.bodySmall,
      labelLarge: IntelCoreTextStyles.labelLarge,
      labelMedium: IntelCoreTextStyles.labelMedium,
    ).apply(
      bodyColor: IntelCoreColors.metallic900,
      displayColor: IntelCoreColors.metallic900,
    ),
    appBarTheme: AppBarTheme(
      backgroundColor: Colors.white.withValues(alpha: 0.9),
      foregroundColor: IntelCoreColors.metallic900,
      elevation: 0,
      centerTitle: false,
      surfaceTintColor: Colors.transparent,
      shadowColor: IntelCoreColors.primary500.withValues(alpha: 0.1),
      titleTextStyle: IntelCoreTextStyles.titleLarge,
    ),
    cardTheme: CardThemeData(
      color: Colors.white,
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
        side: BorderSide(color: IntelCoreColors.metallic200, width: 1),
      ),
      shadowColor: IntelCoreColors.primary500.withValues(alpha: 0.08),
      surfaceTintColor: Colors.transparent,
    ),
    elevatedButtonTheme: ElevatedButtonThemeData(
      style: ElevatedButton.styleFrom(
        backgroundColor: IntelCoreColors.primary500,
        foregroundColor: Colors.white,
        elevation: 0,
        shadowColor: IntelCoreColors.primary500.withValues(alpha: 0.3),
        padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.lg)),
        textStyle: IntelCoreTextStyles.labelLarge,
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        foregroundColor: IntelCoreColors.primary500,
        side: BorderSide(color: IntelCoreColors.primary500, width: 1.5),
        padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.lg)),
        textStyle: IntelCoreTextStyles.labelLarge,
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(
        foregroundColor: IntelCoreColors.primary500,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.md)),
        textStyle: IntelCoreTextStyles.labelLarge,
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: IntelCoreColors.metallic50,
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        borderSide: BorderSide(color: IntelCoreColors.metallic200),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        borderSide: BorderSide(color: IntelCoreColors.metallic200),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        borderSide: BorderSide(color: IntelCoreColors.primary500, width: 2),
      ),
      errorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        borderSide: BorderSide(color: IntelCoreColors.error500),
      ),
      labelStyle: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic500),
      hintStyle: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic400),
      floatingLabelStyle: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary500),
    ),
    dividerTheme: DividerThemeData(
      color: IntelCoreColors.metallic200,
      thickness: 1,
      space: 1,
    ),
    chipTheme: ChipThemeData(
      backgroundColor: IntelCoreColors.primary50,
      selectedColor: IntelCoreColors.primary100,
      labelStyle: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary700),
      secondaryLabelStyle: IntelCoreTextStyles.labelMedium.copyWith(color: Colors.white),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.full)),
      side: BorderSide(color: IntelCoreColors.primary200),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
    ),
    extensions: <ThemeExtension<dynamic>>[
      IntelCoreThemeExtension(),
    ],
  );
}

ThemeData intelCoreDarkTheme() {
  return ThemeData(
    useMaterial3: true,
    brightness: Brightness.dark,
    colorScheme: ColorScheme.dark(
      primary: IntelCoreColors.primary400,
      onPrimary: IntelCoreColors.metallic950,
      secondary: IntelCoreColors.primary300,
      onSecondary: IntelCoreColors.metallic950,
      tertiary: IntelCoreColors.primary500,
      onTertiary: IntelCoreColors.metallic950,
      error: IntelCoreColors.error500,
      onError: Colors.white,
      surface: IntelCoreColors.metallic900,
      onSurface: IntelCoreColors.metallic50,
      surfaceContainerHighest: IntelCoreColors.metallic800,
      outline: IntelCoreColors.metallic700,
    ),
    scaffoldBackgroundColor: IntelCoreColors.metallic950,
    fontFamily: 'Inter',
    textTheme: TextTheme(
      displayLarge: IntelCoreTextStyles.displayLarge,
      displayMedium: IntelCoreTextStyles.displayMedium,
      displaySmall: IntelCoreTextStyles.displaySmall,
      headlineLarge: IntelCoreTextStyles.headlineLarge,
      headlineMedium: IntelCoreTextStyles.headlineMedium,
      headlineSmall: IntelCoreTextStyles.headlineSmall,
      titleLarge: IntelCoreTextStyles.titleLarge,
      titleMedium: IntelCoreTextStyles.titleMedium,
      titleSmall: IntelCoreTextStyles.titleSmall,
      bodyLarge: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic100),
      bodyMedium: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic300),
      bodySmall: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic400),
      labelLarge: IntelCoreTextStyles.labelLarge.copyWith(color: IntelCoreColors.metallic100),
      labelMedium: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.metallic300),
    ).apply(
      bodyColor: IntelCoreColors.metallic50,
      displayColor: IntelCoreColors.metallic50,
    ),
    appBarTheme: AppBarTheme(
      backgroundColor: IntelCoreColors.metallic900.withValues(alpha: 0.9),
      foregroundColor: IntelCoreColors.metallic50,
      elevation: 0,
      centerTitle: false,
      surfaceTintColor: Colors.transparent,
      shadowColor: Colors.black.withValues(alpha: 0.3),
      titleTextStyle: IntelCoreTextStyles.titleLarge.copyWith(color: IntelCoreColors.metallic50),
    ),
    cardTheme: CardThemeData(
      color: IntelCoreColors.metallic900,
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
        side: BorderSide(color: IntelCoreColors.metallic700, width: 1),
      ),
      shadowColor: Colors.black.withValues(alpha: 0.3),
      surfaceTintColor: Colors.transparent,
    ),
    elevatedButtonTheme: ElevatedButtonThemeData(
      style: ElevatedButton.styleFrom(
        backgroundColor: IntelCoreColors.primary500,
        foregroundColor: Colors.white,
        elevation: 0,
        shadowColor: IntelCoreColors.primary500.withValues(alpha: 0.4),
        padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.lg)),
        textStyle: IntelCoreTextStyles.labelLarge,
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        foregroundColor: IntelCoreColors.primary400,
        side: BorderSide(color: IntelCoreColors.primary400, width: 1.5),
        padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.lg)),
        textStyle: IntelCoreTextStyles.labelLarge,
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: IntelCoreColors.metallic800,
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        borderSide: BorderSide(color: IntelCoreColors.metallic700),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        borderSide: BorderSide(color: IntelCoreColors.metallic700),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        borderSide: BorderSide(color: IntelCoreColors.primary400, width: 2),
      ),
      errorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        borderSide: BorderSide(color: IntelCoreColors.error500),
      ),
      labelStyle: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic400),
      hintStyle: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic500),
      floatingLabelStyle: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary400),
    ),
    extensions: <ThemeExtension<dynamic>>[
      IntelCoreThemeExtension(),
    ],
  );
}

class IntelCoreThemeExtension extends ThemeExtension<IntelCoreThemeExtension> {
  // Use final non-const fields since they can't be const
  @override
  IntelCoreThemeExtension copyWith({
    Color? glassLight,
    Color? glassDark,
    List<BoxShadow>? cardShadow,
    List<BoxShadow>? cardHoverShadow,
    List<BoxShadow>? floatingShadow,
    List<BoxShadow>? glowShadow,
    List<BoxShadow>? glassShadow,
  }) {
    return IntelCoreThemeExtension();
  }

  @override
  IntelCoreThemeExtension lerp(ThemeExtension<IntelCoreThemeExtension>? other, double t) {
    return this;
  }

  Color get glassLight => IntelCoreColors.metallic50.withValues(alpha: 0.7);
  Color get glassDark => IntelCoreColors.metallic900.withValues(alpha: 0.7);
  List<BoxShadow> get cardShadow => IntelCoreShadows.metallic;
  List<BoxShadow> get cardHoverShadow => IntelCoreShadows.metallicLg;
  List<BoxShadow> get floatingShadow => IntelCoreShadows.metallicXl;
  List<BoxShadow> get glowShadow => IntelCoreShadows.glow;
  List<BoxShadow> get glassShadow => IntelCoreShadows.glass;
}
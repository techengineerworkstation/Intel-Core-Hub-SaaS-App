// IntelCore Flutter App - Main Entry Point
// Mirrors the web app structure with premium theme and animations

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import 'core/theme/theme.dart';
import 'core/constants/constants.dart';
import 'providers/app_provider.dart';
import 'screens/landing/landing_screen.dart';
import 'screens/auth/auth_screen.dart';
import 'screens/dashboard/dashboard_screen.dart';
import 'screens/plans/plans_screen.dart';
import 'screens/contact/contact_screen.dart';
import 'screens/about/about_screen.dart';
import 'screens/blog/blog_screen.dart';
import 'screens/blog/blog_post_screen.dart';
import 'screens/services/services_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();

  // Set preferred orientations
  SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.portraitDown,
  ]);

  // System UI overlay style
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.dark,
      statusBarBrightness: Brightness.light,
      systemNavigationBarColor: Colors.transparent,
      systemNavigationBarIconBrightness: Brightness.dark,
    ),
  );

  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AppProvider()),
      ],
      child: const IntelCoreApp(),
    ),
  );
}

class IntelCoreApp extends StatelessWidget {
  const IntelCoreApp({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer<AppProvider>(
      builder: (context, appProvider, _) {
        return MaterialApp(
          title: AppConstants.appName,
          debugShowCheckedModeBanner: false,
          theme: intelCoreLightTheme(),
          darkTheme: intelCoreDarkTheme(),
          themeMode: appProvider.themeMode,
          initialRoute: '/',
          onGenerateRoute: _generateRoute,
          navigatorObservers: [appProvider.routeObserver],
        );
      },
    );
  }

  Route<dynamic>? _generateRoute(RouteSettings settings) {
    switch (settings.name) {
      case '/':
        return _buildRoute(const LandingScreen(), settings);
      case '/auth':
        return _buildRoute(const AuthScreen(), settings);
      case '/dashboard':
        return _buildRoute(const DashboardScreen(), settings);
      case '/plans':
        return _buildRoute(const PlansScreen(), settings);
      case '/contact':
        return _buildRoute(const ContactScreen(), settings);
      case '/about':
        return _buildRoute(const AboutScreen(), settings);
      case '/blog':
        return _buildRoute(const BlogScreen(), settings);
      case '/services':
        return _buildRoute(const ServicesScreen(), settings);
      default:
        // Handle dynamic routes like /blog/:slug
        if (settings.name?.startsWith('/blog/') == true) {
          final slug = settings.name!.split('/blog/').last;
          return _buildRoute(BlogPostScreen(slug: slug), settings);
        }
        return _buildRoute(const LandingScreen(), settings);
    }
  }

  PageRouteBuilder _buildRoute(Widget page, RouteSettings settings) {
    return PageRouteBuilder(
      settings: settings,
      pageBuilder: (context, animation, secondaryAnimation) => page,
      transitionsBuilder: (context, animation, secondaryAnimation, child) {
        const begin = Offset(0.0, 0.1);
        const end = Offset.zero;
        const curve = Curves.easeOutCubic;

        var tween = Tween(begin: begin, end: end).chain(CurveTween(curve: curve));
        var offsetAnimation = animation.drive(tween);

        return FadeTransition(
          opacity: animation,
          child: SlideTransition(position: offsetAnimation, child: child),
        );
      },
      transitionDuration: const Duration(milliseconds: 400),
    );
  }
}
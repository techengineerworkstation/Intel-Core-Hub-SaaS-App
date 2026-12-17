// IntelCore Flutter App - App Provider
// Global state management for auth, theme, currency, navigation

import 'package:flutter/material.dart';

class AppProvider extends ChangeNotifier {
  // Theme
  ThemeMode _themeMode = ThemeMode.system;
  ThemeMode get themeMode => _themeMode;

  void setThemeMode(ThemeMode mode) {
    _themeMode = mode;
    notifyListeners();
  }

  void toggleTheme() {
    _themeMode = _themeMode == ThemeMode.dark ? ThemeMode.light : ThemeMode.dark;
    notifyListeners();
  }

  // Currency
  String _currency = 'NGN'; // 'NGN' or 'USD'
  String get currency => _currency;

  void setCurrency(String currency) {
    if (currency == 'NGN' || currency == 'USD') {
      _currency = currency;
      notifyListeners();
    }
  }

  void toggleCurrency() {
    _currency = _currency == 'NGN' ? 'USD' : 'NGN';
    notifyListeners();
  }

  // Auth
  bool _isAuthenticated = false;
  bool get isAuthenticated => _isAuthenticated;

  String? _userEmail;
  String? get userEmail => _userEmail;

  String? _accessToken;
  String? get accessToken => _accessToken;

  bool _hasActiveSubscription = false;
  bool get hasActiveSubscription => _hasActiveSubscription;

  String? _currentPlan;
  String? get currentPlan => _currentPlan;

  void signIn(String email, String token, {bool hasSubscription = false, String? plan}) {
    _isAuthenticated = true;
    _userEmail = email;
    _accessToken = token;
    _hasActiveSubscription = hasSubscription;
    _currentPlan = plan;
    notifyListeners();
  }

  void signOut() {
    _isAuthenticated = false;
    _userEmail = null;
    _accessToken = null;
    _hasActiveSubscription = false;
    _currentPlan = null;
    notifyListeners();
  }

  // Route observer for analytics
  final RouteObserver<PageRoute> routeObserver = RouteObserver<PageRoute>();

  // Loading states
  bool _isLoading = false;
  bool get isLoading => _isLoading;

  void setLoading(bool loading) {
    _isLoading = loading;
    notifyListeners();
  }

  // MFA State
  bool _mfaRequired = false;
  bool get mfaRequired => _mfaRequired;

  String? _mfaMethod; // 'email' or 'totp'
  String? get mfaMethod => _mfaMethod;

  void setMfaRequired(bool required, {String? method}) {
    _mfaRequired = required;
    _mfaMethod = method;
    notifyListeners();
  }

  void clearMfa() {
    _mfaRequired = false;
    _mfaMethod = null;
    notifyListeners();
  }
}
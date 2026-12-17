// IntelCore Flutter App - Auth Service
// Handles authentication with Supabase and MFA via edge Worker

import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:supabase_flutter/supabase_flutter.dart';
import '../../core/constants/constants.dart';

class AuthResult {
  final bool success;
  final String? accessToken;
  final String? error;

  AuthResult({required this.success, this.accessToken, this.error});
}

class AuthService {
  final SupabaseClient _supabase = Supabase.instance.client;
  final String _edgeApiUrl = CompanyInfo.edgeApiUrl;

  Future<AuthResult> signIn(String email, String password) async {
    try {
      final response = await _supabase.auth.signInWithPassword(
        email: email,
        password: password,
      );
      if (response.session != null) {
        return AuthResult(success: true, accessToken: response.session!.accessToken);
      }
      return AuthResult(success: false, error: 'Invalid credentials');
    } on AuthException catch (e) {
      return AuthResult(success: false, error: e.message);
    } catch (e) {
      return AuthResult(success: false, error: e.toString());
    }
  }

  Future<AuthResult> signUp(String email, String password, String fullName) async {
    try {
      final response = await _supabase.auth.signUp(
        email: email,
        password: password,
        data: {'full_name': fullName},
      );
      if (response.session != null) {
        return AuthResult(success: true, accessToken: response.session!.accessToken);
      }
      return AuthResult(success: false, error: 'Sign up failed. Please check your email.');
    } on AuthException catch (e) {
      return AuthResult(success: false, error: e.message);
    } catch (e) {
      return AuthResult(success: false, error: e.toString());
    }
  }

  Future<AuthResult> signInWithGoogle() async {
    try {
      await _supabase.auth.signInWithOAuth(
        OAuthProvider.google,
        redirectTo: 'io.supabase.flutter://login-callback/',
      );
      // OAuth is async - the session will be restored via onAuthStateChange
      return AuthResult(success: true);
    } catch (e) {
      return AuthResult(success: false, error: e.toString());
    }
  }

  Future<AuthResult> signInWithApple() async {
    try {
      await _supabase.auth.signInWithOAuth(
        OAuthProvider.apple,
        redirectTo: 'io.supabase.flutter://login-callback/',
      );
      return AuthResult(success: true);
    } catch (e) {
      return AuthResult(success: false, error: e.toString());
    }
  }

  Future<Map<String, bool>?> getMfaStatus(String accessToken) async {
    try {
      final response = await http.post(
        Uri.parse('$_edgeApiUrl/mfa/status'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'accessToken': accessToken}),
      ).timeout(const Duration(seconds: 15));

      if (response.statusCode == 200) {
        return Map<String, bool>.from(jsonDecode(response.body));
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  Future<void> sendEmailCode(String accessToken) async {
    final response = await http.post(
      Uri.parse('$_edgeApiUrl/mfa/email/send'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'accessToken': accessToken}),
    ).timeout(const Duration(seconds: 15));

    if (response.statusCode != 200) {
      throw Exception('Failed to send code');
    }
  }

  Future<bool> verifyEmailCode(String accessToken, String code) async {
    final response = await http.post(
      Uri.parse('$_edgeApiUrl/mfa/email/verify'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'accessToken': accessToken, 'code': code}),
    ).timeout(const Duration(seconds: 15));

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return data['verified'] == true;
    }
    return false;
  }

  Future<Map<String, String>> setupTotp(String accessToken, String email) async {
    final response = await http.post(
      Uri.parse('$_edgeApiUrl/mfa/totp/setup'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'accessToken': accessToken, 'email': email}),
    ).timeout(const Duration(seconds: 15));

    if (response.statusCode == 200) {
      return Map<String, String>.from(jsonDecode(response.body));
    }
    throw Exception('Failed to setup authenticator');
  }

  Future<bool> verifyTotp(String accessToken, String code, bool forSetup) async {
    final endpoint = forSetup ? 'mfa/totp/verify' : 'mfa/totp/challenge';
    final response = await http.post(
      Uri.parse('$_edgeApiUrl/$endpoint'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'accessToken': accessToken, 'code': code}),
    ).timeout(const Duration(seconds: 15));

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return data['verified'] == true;
    }
    return false;
  }

  Future<void> signOut() async {
    await _supabase.auth.signOut();
  }
}
// IntelCore Flutter App - Auth Screen
// Mirrors the web AuthForm with MFA support

import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';
import '../../providers/app_provider.dart';
import '../../widgets/common/intelcore_widgets.dart';
import '../../widgets/animations/animated_widgets.dart';
import '../../services/auth_service.dart';

enum MfaStep { none, email, totp, totpSetup }

class AuthScreen extends StatefulWidget {
  final String? plan;

  const AuthScreen({super.key, this.plan});

  @override
  State<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends State<AuthScreen> with TickerProviderStateMixin {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _fullNameController = TextEditingController();
  final _mfaCodeController = TextEditingController();

  bool _isSignUp = false;
  bool _showPassword = false;
  bool _isLoading = false;
  String? _error;
  String? _mfaError;

  // MFA State
  MfaStep _mfaStep = MfaStep.none;
  String _mfaMethod = 'email';
  String _totpSecret = '';
  String _totpOtpauth = '';
  String? _accessToken;

  late final AnimationController _mfaController;
  late final Animation<double> _mfaAnimation;

  @override
  void initState() {
    super.initState();
    _mfaController = AnimationController(duration: const Duration(milliseconds: 400), vsync: this);
    _mfaAnimation = CurvedAnimation(parent: _mfaController, curve: Curves.easeOutCubic);

    // Pre-fill if plan passed
    if (widget.plan != null) {
      // Could pre-select plan in UI
    }
  }

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    _fullNameController.dispose();
    _mfaCodeController.dispose();
    _mfaController.dispose();
    super.dispose();
  }

  Future<void> _handleSubmit() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() {
      _isLoading = true;
      _error = null;
    });

    try {
      final email = _emailController.text.trim().toLowerCase();
      if (email != 'engribecpo@gmail.com') {
        throw Exception('Access is restricted. Only engribecpo@gmail.com can sign up or sign in.');
      }

      final authService = AuthService();
      final result = _isSignUp
          ? await authService.signUp(email, _passwordController.text, _fullNameController.text.trim())
          : await authService.signIn(email, _passwordController.text);

      if (result.success && result.accessToken != null) {
        _accessToken = result.accessToken;
        await _checkMfaRequired(_accessToken!);
      } else {
        throw Exception(result.error ?? 'Authentication failed');
      }
    } catch (e) {
      setState(() => _error = e.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  Future<void> _checkMfaRequired(String token) async {
    final authService = AuthService();
    final status = await authService.getMfaStatus(token);

    if (status != null && (status['email'] == true || status['totp'] == true)) {
      setState(() {
        _mfaStep = status['totp'] == true ? MfaStep.totp : MfaStep.email;
        _mfaMethod = status['totp'] == true ? 'totp' : 'email';
      });
      _mfaController.forward();
    } else {
      _completeAuth();
    }
  }

  Future<void> _verifyMfaCode() async {
    if (_mfaCodeController.text.length != 6 || _accessToken == null) return;

    setState(() {
      _mfaLoading = true;
      _mfaError = null;
    });

    try {
      final authService = AuthService();
      bool verified = false;

      if (_mfaStep == MfaStep.totpSetup) {
        verified = await authService.verifyTotp(_accessToken!, _mfaCodeController.text, true);
      } else if (_mfaMethod == 'totp') {
        verified = await authService.verifyTotp(_accessToken!, _mfaCodeController.text, false);
      } else {
        verified = await authService.verifyEmailCode(_accessToken!, _mfaCodeController.text);
      }

      if (verified) {
        _completeAuth();
      } else {
        setState(() => _mfaError = 'Invalid code. Please try again.');
      }
    } catch (e) {
      setState(() => _mfaError = e.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) setState(() => _mfaLoading = false);
    }
  }

  Future<void> _setupTotp() async {
    if (_accessToken == null) return;

    setState(() => _mfaLoading = true);

    try {
      final authService = AuthService();
      final result = await authService.setupTotp(_accessToken!, _emailController.text);
      setState(() {
        _totpSecret = result['secret']!;
        _totpOtpauth = result['otpauth']!;
        _mfaStep = MfaStep.totpSetup;
        _mfaMethod = 'totp';
      });
    } catch (e) {
      setState(() => _mfaError = e.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) setState(() => _mfaLoading = false);
    }
  }

  Future<void> _sendEmailCode() async {
    if (_accessToken == null) return;

    setState(() => _mfaLoading = true);

    try {
      final authService = AuthService();
      await authService.sendEmailCode(_accessToken!);
      setState(() {
        _mfaStep = MfaStep.email;
        _mfaMethod = 'email';
      });
    } catch (e) {
      setState(() => _mfaError = e.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) setState(() => _mfaLoading = false);
    }
  }

  void _completeAuth() {
    final appProvider = context.read<AppProvider>();
    appProvider.signIn(_emailController.text, _accessToken!, hasSubscription: widget.plan != null, plan: widget.plan);
    Navigator.of(context).pushReplacementNamed('/dashboard');
  }

  void _backToAuth() {
    setState(() {
      _mfaStep = MfaStep.none;
      _mfaCodeController.clear();
      _mfaError = null;
      _totpSecret = '';
      _totpOtpauth = '';
      _accessToken = null;
    });
    _mfaController.reverse();
  }

  bool _mfaLoading = false;

  @override
  Widget build(BuildContext context) {
    if (_mfaStep != MfaStep.none) {
      return _buildMfaScreen();
    }

    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: IntelCoreColors.meshGradient,
        ),
        child: SafeArea(
          child: Center(
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(IntelCoreSpacing.lg),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 420),
                child: AnimatedSection(
                  child: IntelCoreCard(
                    padding: const EdgeInsets.all(IntelCoreSpacing.xl),
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        // Logo
                        Container(
                          width: 72,
                          height: 72,
                          decoration: BoxDecoration(
                            gradient: IntelCoreColors.primaryGradient,
                            borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                          ),
                          child: const Icon(Icons.auto_awesome, color: Colors.white, size: 36),
                        ),
                        const SizedBox(height: IntelCoreSpacing.lg),
                        Text(_isSignUp ? 'Create account' : 'Welcome back', style: IntelCoreTextStyles.headlineLarge),
                        const SizedBox(height: IntelCoreSpacing.sm),
                        Text(
                          _isSignUp ? 'Start your 14-day free trial' : 'Sign in to IntelCore',
                          style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic500),
                          textAlign: TextAlign.center,
                        ),
                        const SizedBox(height: IntelCoreSpacing.xl),

                        // Social buttons
                        _SocialButton(
                          label: 'Continue with Google',
                          icon: _GoogleIcon(),
                          onPressed: _handleGoogleSignIn,
                        ),
                        const SizedBox(height: IntelCoreSpacing.md),
                        _SocialButton(
                          label: 'Continue with Apple',
                          icon: Icon(Icons.apple, size: 20, color: IntelCoreColors.metallic900),
                          onPressed: _handleAppleSignIn,
                          isDark: true,
                        ),
                        const SizedBox(height: IntelCoreSpacing.lg),

                        // Divider
                        Row(
                          children: [
                            const Expanded(child: Divider(color: IntelCoreColors.metallic200)),
                            Padding(
                              padding: const EdgeInsets.symmetric(horizontal: IntelCoreSpacing.md),
                              child: Text('or continue with email', style: IntelCoreTextStyles.bodySmall),
                            ),
                            const Expanded(child: Divider(color: IntelCoreColors.metallic200)),
                          ],
                        ),
                        const SizedBox(height: IntelCoreSpacing.lg),

                        // Error
                        if (_error != null)
                          Container(
                            width: double.infinity,
                            padding: const EdgeInsets.all(IntelCoreSpacing.md),
                            margin: const EdgeInsets.only(bottom: IntelCoreSpacing.lg),
                            decoration: BoxDecoration(
                              color: IntelCoreColors.error500.withValues(alpha: 0.1),
                              borderRadius: BorderRadius.circular(IntelCoreRadius.md),
                              border: Border.all(color: IntelCoreColors.error500.withValues(alpha: 0.3)),
                            ),
                            child: Text(_error!, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.error500)),
                          ),

                        // Form
                        Form(
                          key: _formKey,
                          child: Column(
                            children: [
                              if (_isSignUp) ...[
                                IntelCoreTextField(
                                  label: 'Full Name',
                                  hint: 'John Doe',
                                  controller: _fullNameController,
                                  validator: (v) => v?.isEmpty == true ? 'Required' : null,
                                  textCapitalization: TextCapitalization.words,
                                ),
                                const SizedBox(height: IntelCoreSpacing.md),
                              ],
                              IntelCoreTextField(
                                label: 'Email',
                                hint: 'you@company.com',
                                controller: _emailController,
                                keyboardType: TextInputType.emailAddress,
                                validator: (v) {
                                  if (v?.isEmpty == true) return 'Required';
                                  if (!v!.contains('@')) return 'Invalid email';
                                  return null;
                                },
                              ),
                              const SizedBox(height: IntelCoreSpacing.md),
                              IntelCoreTextField(
                                label: 'Password',
                                hint: '••••••••',
                                controller: _passwordController,
                                obscureText: !_showPassword,
                                validator: (v) {
                                  if (v?.isEmpty == true) return 'Required';
                                  if (v!.length < 8) return 'Min 8 characters';
                                  return null;
                                },
                                suffixIcon: IconButton(
                                  icon: Icon(_showPassword ? Icons.visibility_off : Icons.visibility, color: IntelCoreColors.metallic400),
                                  onPressed: () => setState(() => _showPassword = !_showPassword),
                                ),
                              ),
                              const SizedBox(height: IntelCoreSpacing.lg),
                              IntelCoreButton.primary(
                                text: _isSignUp ? 'Create Account' : 'Sign In',
                                fullWidth: true,
                                isLoading: _isLoading,
                                onPressed: _handleSubmit,
                                size: ButtonSize.large,
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(height: IntelCoreSpacing.lg),

                        // Toggle
                        Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Text(_isSignUp ? 'Already have an account?' : "Don't have an account?", style: IntelCoreTextStyles.bodyMedium),
                            TextButton(
                              onPressed: () => setState(() {
                                _isSignUp = !_isSignUp;
                                _error = null;
                              }),
                              child: Text(_isSignUp ? 'Sign in' : 'Sign up', style: IntelCoreTextStyles.labelLarge.copyWith(color: IntelCoreColors.primary500)),
                            ),
                          ],
                        ),
                        const SizedBox(height: IntelCoreSpacing.md),
                        Text(
                          'By continuing, you agree to our Terms of Service and Privacy Policy',
                          style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic500),
                          textAlign: TextAlign.center,
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildMfaScreen() {
    final isSetup = _mfaStep == MfaStep.totpSetup;
    final isTotp = _mfaMethod == 'totp';

    return Scaffold(
      body: Container(
        decoration: BoxDecoration(gradient: IntelCoreColors.meshGradient),
        child: SafeArea(
          child: Center(
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(IntelCoreSpacing.lg),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 420),
                child: AnimatedSection(
                  child: IntelCoreCard(
                    padding: const EdgeInsets.all(IntelCoreSpacing.xl),
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        // Back button
                        Align(
                          alignment: Alignment.centerRight,
                          child: IconButton(
                            icon: const Icon(Icons.close),
                            onPressed: _backToAuth,
                          ),
                        ),

                        // Icon & Title
                        Container(
                          width: 64,
                          height: 64,
                          decoration: BoxDecoration(
                            color: isTotp ? IntelCoreColors.primary100 : IntelCoreColors.purple.withValues(alpha: 0.1),
                            borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                          ),
                          child: Icon(
                            isTotp ? Icons.verified_user : Icons.email_outlined,
                            size: 28,
                            color: isTotp ? IntelCoreColors.primary600 : IntelCoreColors.purple,
                          ),
                        ),
                        const SizedBox(height: IntelCoreSpacing.lg),
                        Text(isSetup ? 'Set up Authenticator' : 'Verify Your Identity', style: IntelCoreTextStyles.headlineLarge),
                        const SizedBox(height: IntelCoreSpacing.sm),
                        Text(
                          isSetup
                              ? 'Scan the QR code or enter the key manually in your authenticator app'
                              : isTotp
                                  ? 'Enter the 6-digit code from your authenticator app'
                                  : 'We sent a 6-digit code to ${_emailController.text}',
                          style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic500),
                          textAlign: TextAlign.center,
                        ),
                        const SizedBox(height: IntelCoreSpacing.xl),

                        // QR Code for TOTP setup
                        if (isSetup && _totpOtpauth.isNotEmpty) ...[
                          Container(
                            padding: const EdgeInsets.all(IntelCoreSpacing.md),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                              border: Border.all(color: IntelCoreColors.metallic200),
                            ),
                            child: Image.network(
                              'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${Uri.encodeComponent(_totpOtpauth)}',
                              width: 200,
                              height: 200,
                            ),
                          ),
                          const SizedBox(height: IntelCoreSpacing.md),
                          Text('Can\'t scan? Enter this key:', style: IntelCoreTextStyles.bodySmall),
                          const SizedBox(height: IntelCoreSpacing.sm),
                          Container(
                            padding: const EdgeInsets.all(IntelCoreSpacing.md),
                            decoration: BoxDecoration(
                              color: IntelCoreColors.metallic100,
                              borderRadius: BorderRadius.circular(IntelCoreRadius.md),
                            ),
                            child: SelectableText(
                              _totpSecret.replaceAllMapped(RegExp(r'.{4}'), (m) => '${m[0]} ').trim(),
                              style: IntelCoreTextStyles.bodyMedium.copyWith(fontFamily: 'monospace', letterSpacing: 2),
                            ),
                          ),
                          const SizedBox(height: IntelCoreSpacing.lg),
                        ],

                        // MFA Code Input
                        IntelCoreTextField(
                          label: '6-digit code',
                          hint: '123456',
                          controller: _mfaCodeController,
                          keyboardType: TextInputType.number,
                          maxLength: 6,
                          validator: (v) => v?.length != 6 ? 'Enter 6 digits' : null,
                        ),

                        if (_mfaError != null) ...[
                          const SizedBox(height: IntelCoreSpacing.md),
                          Text(_mfaError!, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.error500)),
                        ],

                        const SizedBox(height: IntelCoreSpacing.lg),
                        IntelCoreButton.primary(
                          text: isSetup ? 'Verify & Continue' : 'Verify & Continue',
                          fullWidth: true,
                          isLoading: _mfaLoading,
                          onPressed: _verifyMfaCode,
                          size: ButtonSize.large,
                        ),

                        if (!isSetup) ...[
                          const SizedBox(height: IntelCoreSpacing.md),
                          if (isTotp)
                            IntelCoreButton.secondary(
                              text: 'Use Email Code Instead',
                              fullWidth: true,
                              onPressed: _sendEmailCode,
                              isLoading: _mfaLoading,
                            )
                          else
                            IntelCoreButton.ghost(
                              text: 'Use Authenticator App Instead',
                              fullWidth: true,
                              onPressed: _setupTotp,
                            ),
                          const SizedBox(height: IntelCoreSpacing.md),
                          IntelCoreButton.ghost(
                            text: _mfaMethod == 'email' ? 'Resend Code' : 'Back',
                            fullWidth: true,
                            onPressed: _mfaMethod == 'email' ? _sendEmailCode : _backToAuth,
                          ),
                        ],

                        const SizedBox(height: IntelCoreSpacing.md),
                        IntelCoreButton.ghost(
                          text: 'Back to Sign In',
                          fullWidth: true,
                          onPressed: _backToAuth,
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  Future<void> _handleGoogleSignIn() async {
    setState(() { _isLoading = true; _error = null; });
    try {
      final authService = AuthService();
      final result = await authService.signInWithGoogle();
      if (result.success && result.accessToken != null) {
        _accessToken = result.accessToken;
        await _checkMfaRequired(_accessToken!);
      } else {
        throw Exception(result.error ?? 'Google sign in failed');
      }
    } catch (e) {
      setState(() => _error = e.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  Future<void> _handleAppleSignIn() async {
    setState(() { _isLoading = true; _error = null; });
    try {
      final authService = AuthService();
      final result = await authService.signInWithApple();
      if (result.success && result.accessToken != null) {
        _accessToken = result.accessToken;
        await _checkMfaRequired(_accessToken!);
      } else {
        throw Exception(result.error ?? 'Apple sign in failed');
      }
    } catch (e) {
      setState(() => _error = e.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }
}

// Google icon painter
class _GoogleIcon extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return CustomPaint(size: const Size(20, 20), painter: _GoogleIconPainter());
  }
}

class _GoogleIconPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..style = PaintingStyle.fill;
    final center = Offset(size.width / 2, size.height / 2);
    final radius = size.width / 2;

    // Simplified Google logo - colored arcs
    const colors = [Color(0xFF4285F4), Color(0xFF34A853), Color(0xFFFBBC05), Color(0xFFEA4335)];
    for (int i = 0; i < 4; i++) {
      paint.color = colors[i];
      canvas.drawArc(
        Rect.fromCircle(center: center, radius: radius),
        -math.pi / 2 + i * math.pi / 2,
        math.pi / 2,
        true,
        paint,
      );
    }
    // Inner circle
    paint.color = Colors.white;
    canvas.drawCircle(center, radius * 0.55, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

class _SocialButton extends StatelessWidget {
  final String label;
  final Widget icon;
  final VoidCallback? onPressed;
  final bool isDark;

  const _SocialButton({required this.label, required this.icon, this.onPressed, this.isDark = false});

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: double.infinity,
      child: OutlinedButton.icon(
        onPressed: onPressed,
        icon: icon,
        label: Text(label, style: IntelCoreTextStyles.labelLarge.copyWith(color: isDark ? IntelCoreColors.metallic900 : IntelCoreColors.metallic700)),
        style: OutlinedButton.styleFrom(
          padding: const EdgeInsets.symmetric(vertical: 16),
          side: BorderSide(color: isDark ? IntelCoreColors.metallic900 : IntelCoreColors.metallic200, width: 1.5),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.lg)),
          backgroundColor: isDark ? Colors.white : null,
        ),
      ),
    );
  }
}
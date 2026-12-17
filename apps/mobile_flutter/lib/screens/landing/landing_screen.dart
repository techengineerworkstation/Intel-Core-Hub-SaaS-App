// IntelCore Flutter App - Landing Screen
// Mirrors the web LandingPage with premium animations and three.js-style effects

import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';
import '../../providers/app_provider.dart';
import '../auth/auth_screen.dart';
import '../plans/plans_screen.dart';
import '../../widgets/common/intelcore_widgets.dart';
import '../../widgets/animations/animated_widgets.dart';

class LandingScreen extends StatefulWidget {
  const LandingScreen({super.key});

  @override
  State<LandingScreen> createState() => _LandingScreenState();
}

class _LandingScreenState extends State<LandingScreen> with TickerProviderStateMixin {
  late final ScrollController _scrollController;
  late final AnimationController _fabController;
  late final Animation<double> _fabAnimation;

  @override
  void initState() {
    super.initState();
    _scrollController = ScrollController();
    _fabController = AnimationController(
      duration: const Duration(milliseconds: 300),
      vsync: this,
    );
    _fabAnimation = CurvedAnimation(parent: _fabController, curve: Curves.easeOutBack);
    _fabController.forward();
  }

  @override
  void dispose() {
    _scrollController.dispose();
    _fabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final appProvider = context.watch<AppProvider>();

    // Redirect if authenticated with subscription
    if (appProvider.isAuthenticated && appProvider.hasActiveSubscription) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        Navigator.of(context).pushReplacementNamed('/dashboard');
      });
    }

    return Scaffold(
      body: Stack(
        children: [
          // Main scrollable content
          CustomScrollView(
            controller: _scrollController,
            slivers: [
              // Navigation Bar (sliver persistent header)
              SliverPersistentHeader(
                pinned: true,
                delegate: _NavBarDelegate(
                  onSignIn: () => _navigateToAuth(),
                  onGetStarted: () => _navigateToAuth(),
                ),
              ),

              // Hero Section
              SliverToBoxAdapter(
                child: _buildHeroSection(),
              ),

              // Trust Indicators
              SliverToBoxAdapter(
                child: _buildTrustIndicators(),
              ),

              // Features
              SliverToBoxAdapter(
                child: _buildFeaturesSection(),
              ),

              // Services Overview
              SliverToBoxAdapter(
                child: _buildServicesSection(),
              ),

              // Pricing
              SliverToBoxAdapter(
                child: _buildPricingSection(),
              ),

              // CTA
              SliverToBoxAdapter(
                child: _buildCtaSection(),
              ),

              // Footer space
              const SliverToBoxAdapter(child: SizedBox(height: 100)),
            ],
          ),

          // Floating Action Button (WhatsApp)
          Positioned(
            bottom: 24,
            right: 24,
            child: ScaleTransition(
              scale: _fabAnimation,
              child: FloatingActionButton.extended(
                onPressed: () => _launchWhatsApp(),
                backgroundColor: IntelCoreColors.whatsapp,
                foregroundColor: Colors.white,
                elevation: 8,
                extendedPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.full)),
                icon: const Icon(Icons.chat_bubble_outline, size: 24),
                label: const Text('WhatsApp', style: TextStyle(fontWeight: FontWeight.w600)),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildHeroSection() {
    return SizedBox(
      height: MediaQuery.of(context).size.height * 0.85,
      child: Stack(
        children: [
          // Three.js-style animated background
          FloatingParticlesBackground(
            intensity: 1.0,
            color: IntelCoreColors.primary500,
          ),

          // Content
          Center(
            child: SingleChildScrollView(
              padding: const EdgeInsets.symmetric(horizontal: IntelCoreSpacing.lg, vertical: IntelCoreSpacing.xxl),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 800),
                child: AnimatedSection(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      // Badge
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                        decoration: BoxDecoration(
                          color: IntelCoreColors.primary50,
                          borderRadius: BorderRadius.circular(IntelCoreRadius.full),
                          border: Border.all(color: IntelCoreColors.primary100),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Icon(Icons.auto_awesome, size: 16, color: IntelCoreColors.primary700),
                            const SizedBox(width: 8),
                            Text(
                              'New: AI Voice Agent + Vulnerability Assessment + Mobile App Dev',
                              style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary700),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(height: IntelCoreSpacing.xl),

                      // Headline
                      ShaderMask(
                        shaderCallback: (bounds) => IntelCoreColors.premiumGradient.createShader(bounds),
                        child: Text(
                          'Enterprise Intelligence\nHub',
                          textAlign: TextAlign.center,
                          style: IntelCoreTextStyles.displayLarge.copyWith(color: Colors.white),
                        ),
                      ),
                      const SizedBox(height: IntelCoreSpacing.lg),

                      // Subheadline
                      Text(
                        'Unify your data, automate marketing, secure your assets, and scale with AI-driven insights. All in one platform built for modern enterprises.',
                        textAlign: TextAlign.center,
                        style: IntelCoreTextStyles.bodyLarge.copyWith(
                          fontSize: 20,
                          color: IntelCoreColors.metallic600,
                          height: 1.7,
                        ),
                      ),
                      const SizedBox(height: IntelCoreSpacing.xxl),

                      // CTA Buttons
                      Wrap(
                        spacing: IntelCoreSpacing.md,
                        runSpacing: IntelCoreSpacing.md,
                        alignment: WrapAlignment.center,
                        children: [
                          IntelCoreButton.primary(
                            text: 'Start Now',
                            icon: Icons.arrow_forward_rounded,
                            onPressed: () => _navigateToAuth(plan: 'pro'),
                            size: ButtonSize.large,
                          ),
                          IntelCoreButton.secondary(
                            text: 'View Features',
                            onPressed: () => _scrollToFeatures(),
                            size: ButtonSize.large,
                          ),
                        ],
                      ),
                      const SizedBox(height: IntelCoreSpacing.xl),

                      // Trust line
                      Text(
                        'Pay securely with Paystack · Instant access after payment · Cancel anytime',
                        style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic500),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTrustIndicators() {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: IntelCoreSpacing.xxl, horizontal: IntelCoreSpacing.lg),
      decoration: BoxDecoration(
        color: IntelCoreColors.metallic50.withValues(alpha: 0.5),
        border: Border(
          top: BorderSide(color: IntelCoreColors.metallic200),
          bottom: BorderSide(color: IntelCoreColors.metallic200),
        ),
      ),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 800),
          child: AnimatedSection(
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: AppConstants.trustStats.map((stat) => Column(
                children: [
                  Text(
                    stat['value']!,
                    style: IntelCoreTextStyles.headlineMedium.copyWith(color: IntelCoreColors.primary600),
                  ),
                  const SizedBox(height: 4),
                  Text(stat['label']!, style: IntelCoreTextStyles.bodySmall),
                ],
              )).toList(),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildFeaturesSection() {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: IntelCoreSpacing.xxl, horizontal: IntelCoreSpacing.lg),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 1200),
          child: AnimatedSection(
            child: Column(
              children: [
                // Section header
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                  decoration: BoxDecoration(
                    color: IntelCoreColors.primary50,
                    borderRadius: BorderRadius.circular(IntelCoreRadius.full),
                    border: Border.all(color: IntelCoreColors.primary100),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(Icons.auto_awesome, size: 16, color: IntelCoreColors.primary700),
                      const SizedBox(width: 8),
                      Text('Core Features', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary700)),
                    ],
                  ),
                ),
                const SizedBox(height: IntelCoreSpacing.lg),
                Text(
                  'Everything you need to grow',
                  style: IntelCoreTextStyles.headlineLarge,
                ),
                const SizedBox(height: IntelCoreSpacing.md),
                Text(
                  'Nine integrated services that work together seamlessly. No more juggling multiple vendors.',
                  textAlign: TextAlign.center,
                  style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600),
                ),
                const SizedBox(height: IntelCoreSpacing.xxl),

                // Features grid
                LayoutBuilder(
                  builder: (context, constraints) {
                    final crossAxisCount = constraints.maxWidth > 900 ? 3 : constraints.maxWidth > 600 ? 2 : 1;
                    return GridView.builder(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: crossAxisCount,
                        crossAxisSpacing: IntelCoreSpacing.lg,
                        mainAxisSpacing: IntelCoreSpacing.lg,
                        childAspectRatio: 0.9,
                      ),
                      itemCount: AppConstants.features.length,
                      itemBuilder: (context, index) {
                        final feature = AppConstants.features[index];
                        return AnimatedSection(
                          delay: Duration(milliseconds: index * 60),
                          child: _FeatureCard(
                            title: feature['title'] as String,
                            desc: feature['desc'] as String,
                            iconName: feature['icon'] as String,
                          ),
                        );
                      },
                    );
                  },
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildServicesSection() {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: IntelCoreSpacing.xxl, horizontal: IntelCoreSpacing.lg),
      color: IntelCoreColors.metallic50,
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 1200),
          child: AnimatedSection(
            child: Column(
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                  decoration: BoxDecoration(
                    color: IntelCoreColors.primary50,
                    borderRadius: BorderRadius.circular(IntelCoreRadius.full),
                    border: Border.all(color: IntelCoreColors.primary100),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(Icons.settings, size: 16, color: IntelCoreColors.primary700),
                      const SizedBox(width: 8),
                      Text('Integrated Services', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary700)),
                    ],
                  ),
                ),
                const SizedBox(height: IntelCoreSpacing.lg),
                Text(
                  'Nine services, one platform',
                  style: IntelCoreTextStyles.headlineLarge,
                ),
                const SizedBox(height: IntelCoreSpacing.md),
                Text(
                  'Each service is powerful alone. Together, they create an unfair advantage.',
                  textAlign: TextAlign.center,
                  style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600),
                ),
                const SizedBox(height: IntelCoreSpacing.xxl),

                LayoutBuilder(
                  builder: (context, constraints) {
                    final crossAxisCount = constraints.maxWidth > 900 ? 3 : constraints.maxWidth > 600 ? 2 : 1;
                    return GridView.builder(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: crossAxisCount,
                        crossAxisSpacing: IntelCoreSpacing.lg,
                        mainAxisSpacing: IntelCoreSpacing.lg,
                        childAspectRatio: 1.1,
                      ),
                      itemCount: AppConstants.features.length,
                      itemBuilder: (context, index) {
                        final service = AppConstants.features[index];
                        return AnimatedSection(
                          delay: Duration(milliseconds: index * 50),
                          child: _ServiceCard(
                            title: service['title'] as String,
                            desc: service['desc'] as String,
                            iconName: service['icon'] as String,
                            tags: const ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'],
                          ),
                        );
                      },
                    );
                  },
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildPricingSection() {
    final appProvider = context.watch<AppProvider>();
    final currency = appProvider.currency;

    return Container(
      padding: const EdgeInsets.symmetric(vertical: IntelCoreSpacing.xxl, horizontal: IntelCoreSpacing.lg),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 1200),
          child: AnimatedSection(
            child: Column(
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                  decoration: BoxDecoration(
                    color: IntelCoreColors.primary50,
                    borderRadius: BorderRadius.circular(IntelCoreRadius.full),
                    border: Border.all(color: IntelCoreColors.primary100),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(Icons.lock_outline, size: 16, color: IntelCoreColors.primary700),
                      const SizedBox(width: 8),
                      Text('Simple, Transparent Pricing', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary700)),
                    ],
                  ),
                ),
                const SizedBox(height: IntelCoreSpacing.lg),
                Text('Choose the plan that fits', style: IntelCoreTextStyles.headlineLarge),
                const SizedBox(height: IntelCoreSpacing.md),
                Text(
                  'Choose your plan and pay securely with Paystack to get instant access.',
                  textAlign: TextAlign.center,
                  style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600),
                ),
                const SizedBox(height: IntelCoreSpacing.lg),

                // Currency Toggle
                Container(
                  padding: const EdgeInsets.all(4),
                  decoration: BoxDecoration(
                    color: IntelCoreColors.metallic100,
                    borderRadius: BorderRadius.circular(IntelCoreRadius.full),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: ['NGN', 'USD'].map((c) => Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 4),
                      child: ChoiceChip(
                        label: Text(c),
                        selected: currency == c,
                        onSelected: (_) => appProvider.setCurrency(c),
                        selectedColor: IntelCoreColors.primary500,
                        labelStyle: TextStyle(
                          color: currency == c ? Colors.white : IntelCoreColors.metallic700,
                          fontWeight: FontWeight.w600,
                        ),
                        backgroundColor: Colors.transparent,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.full)),
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                      ),
                    )).toList(),
                  ),
                ),

                const SizedBox(height: IntelCoreSpacing.xxl),

                // Pricing Cards
                LayoutBuilder(
                  builder: (context, constraints) {
                    final crossAxisCount = constraints.maxWidth > 900 ? 3 : constraints.maxWidth > 600 ? 2 : 1;
                    return GridView.builder(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: crossAxisCount,
                        crossAxisSpacing: IntelCoreSpacing.lg,
                        mainAxisSpacing: IntelCoreSpacing.lg,
                        childAspectRatio: 0.85,
                      ),
                      itemCount: AppConstants.plans.length,
                      itemBuilder: (context, index) {
                        final planKey = AppConstants.plans.keys.elementAt(index);
                        final plan = AppConstants.plans[planKey]!;
                        return AnimatedSection(
                          delay: Duration(milliseconds: index * 100),
                          child: _PricingCard(
                            plan: plan,
                            currency: currency,
                            onPressed: () => _navigateToAuth(plan: planKey),
                          ),
                        );
                      },
                    );
                  },
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildCtaSection() {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: IntelCoreSpacing.xxl, horizontal: IntelCoreSpacing.lg),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 800),
          child: AnimatedSection(
            child: Container(
              decoration: BoxDecoration(
                gradient: IntelCoreColors.premiumGradient,
                borderRadius: BorderRadius.circular(IntelCoreRadius.xl * 2),
                boxShadow: IntelCoreShadows.glow,
              ),
              padding: const EdgeInsets.all(IntelCoreSpacing.xl * 2),
              child: Column(
                children: [
                  Text(
                    'Ready to transform your business?',
                    textAlign: TextAlign.center,
                    style: IntelCoreTextStyles.headlineLarge.copyWith(color: Colors.white),
                  ),
                  const SizedBox(height: IntelCoreSpacing.md),
                  Text(
                    'Join 10,000+ companies using IntelCore to unify their data, automate marketing, and secure their future.',
                    textAlign: TextAlign.center,
                    style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.primary100),
                  ),
                  const SizedBox(height: IntelCoreSpacing.xl),
                  Wrap(
                    spacing: IntelCoreSpacing.md,
                    runSpacing: IntelCoreSpacing.md,
                    alignment: WrapAlignment.center,
                    children: [
                      IntelCoreButton(
                        text: 'Start Now',
                        icon: Icons.arrow_forward_rounded,
                        onPressed: () => _navigateToAuth(plan: 'pro'),
                        size: ButtonSize.large,
                        backgroundColor: Colors.white,
                        foregroundColor: IntelCoreColors.primary600,
                      ),
                      IntelCoreButton.outline(
                        text: 'Contact Sales',
                        onPressed: () => _launchEmail(),
                        size: ButtonSize.large,
                        borderColor: Colors.white,
                        foregroundColor: Colors.white,
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  void _navigateToAuth({String? plan}) {
    Navigator.of(context).pushNamed('/auth', arguments: {'plan': plan});
  }

  void _scrollToFeatures() {
    Navigator.of(context).pushNamed('/plans');
  }

  Future<void> _launchWhatsApp() async {
    final url = Uri.parse(CompanyInfo.whatsappWithMessageUrl);
    if (await canLaunchUrl(url)) await launchUrl(url, mode: LaunchMode.externalApplication);
  }

  Future<void> _launchEmail() async {
    final url = Uri.parse(CompanyInfo.mailtoUrl);
    if (await canLaunchUrl(url)) await launchUrl(url);
  }
}

// --- Feature Card ---
class _FeatureCard extends StatelessWidget {
  final String title;
  final String desc;
  final String iconName;

  const _FeatureCard({required this.title, required this.desc, required this.iconName});

  @override
  Widget build(BuildContext context) {
    return IntelCoreCard(
      onTap: () {},
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 56,
            height: 56,
            decoration: BoxDecoration(
              color: IntelCoreColors.primary100,
              borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
            ),
            child: Icon(_getIcon(iconName), size: 28, color: IntelCoreColors.primary600),
          ),
          const SizedBox(height: IntelCoreSpacing.lg),
          Text(title, style: IntelCoreTextStyles.titleMedium),
          const SizedBox(height: IntelCoreSpacing.sm),
          Text(desc, style: IntelCoreTextStyles.bodyMedium, maxLines: 4, overflow: TextOverflow.ellipsis),
        ],
      ),
    );
  }

  IconData _getIcon(String name) {
    switch (name) {
      case 'analytics': return Icons.analytics_outlined;
      case 'web': return Icons.web_outlined;
      case 'marketing': return Icons.campaign_outlined;
      case 'ai': return Icons.smart_toy_outlined;
      case 'crm': return Icons.people_outline;
      case 'security': return Icons.security_outlined;
      case 'mobile': return Icons.phone_android_outlined;
      case 'maps': return Icons.map_outlined;
      case 'branding': return Icons.palette_outlined;
      default: return Icons.star_outline;
    }
  }
}

// --- Service Card ---
class _ServiceCard extends StatelessWidget {
  final String title;
  final String desc;
  final String iconName;
  final List<String> tags;

  const _ServiceCard({required this.title, required this.desc, required this.iconName, required this.tags});

  @override
  Widget build(BuildContext context) {
    return IntelCoreCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: IntelCoreColors.primary100,
              borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
            ),
            child: Icon(_getIcon(iconName), size: 24, color: IntelCoreColors.primary600),
          ),
          const SizedBox(height: IntelCoreSpacing.md),
          Text(title, style: IntelCoreTextStyles.titleMedium),
          const SizedBox(height: IntelCoreSpacing.sm),
          Text(desc, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic600)),
          const Spacer(),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: tags.map((tag) => Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: IntelCoreColors.metallic100,
                borderRadius: BorderRadius.circular(IntelCoreRadius.full),
              ),
              child: Text(tag, style: IntelCoreTextStyles.labelMedium.copyWith(fontSize: 10)),
            )).toList(),
          ),
        ],
      ),
    );
  }

  IconData _getIcon(String name) {
    switch (name) {
      case 'analytics': return Icons.analytics_outlined;
      case 'web': return Icons.web_outlined;
      case 'marketing': return Icons.campaign_outlined;
      case 'ai': return Icons.smart_toy_outlined;
      case 'crm': return Icons.people_outline;
      case 'security': return Icons.security_outlined;
      case 'mobile': return Icons.phone_android_outlined;
      case 'maps': return Icons.map_outlined;
      case 'branding': return Icons.palette_outlined;
      default: return Icons.star_outline;
    }
  }
}

// --- Pricing Card ---
class _PricingCard extends StatelessWidget {
  final Map<String, dynamic> plan;
  final String currency;
  final VoidCallback onPressed;

  const _PricingCard({required this.plan, required this.currency, required this.onPressed});

  @override
  Widget build(BuildContext context) {
    final isPopular = plan['popular'] as bool;
    final price = currency == 'NGN' ? plan['priceNgn'] as int : plan['priceUsd'] as int;
    final currencySymbol = currency == 'NGN' ? '₦' : '\$';

    return IntelCoreCard(
      isPopular: isPopular,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (isPopular)
            Container(
              margin: const EdgeInsets.only(bottom: IntelCoreSpacing.md),
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
              decoration: BoxDecoration(
                color: IntelCoreColors.primary500,
                borderRadius: BorderRadius.circular(IntelCoreRadius.full),
              ),
              child: Text('Most Popular', style: IntelCoreTextStyles.labelMedium.copyWith(color: Colors.white, fontSize: 11)),
            ),
          Text(plan['name'] as String, style: IntelCoreTextStyles.titleLarge),
          const SizedBox(height: IntelCoreSpacing.md),
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text('$currencySymbol${price.toString().replaceAllMapped(RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'), (m) => '${m[1]},')}',
                  style: IntelCoreTextStyles.displayMedium.copyWith(fontSize: 36)),
              const SizedBox(width: 4),
              Text(plan['period'] as String, style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic500)),
            ],
          ),
          const SizedBox(height: IntelCoreSpacing.sm),
          Text(plan['description'] as String, style: IntelCoreTextStyles.bodySmall),
          const SizedBox(height: IntelCoreSpacing.lg),
          Expanded(
            child: Column(
              children: (plan['features'] as List<String>).map((feature) => Padding(
                padding: const EdgeInsets.only(bottom: IntelCoreSpacing.md),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.check_circle, size: 20, color: IntelCoreColors.success500),
                    const SizedBox(width: IntelCoreSpacing.sm),
                    Expanded(child: Text(feature, style: IntelCoreTextStyles.bodySmall)),
                  ],
                ),
              )).toList(),
            ),
          ),
          const SizedBox(height: IntelCoreSpacing.lg),
          IntelCoreButton(
            text: plan['ctaText'] as String,
            variant: isPopular ? ButtonVariant.primary : ButtonVariant.secondary,
            fullWidth: true,
            onPressed: onPressed,
          ),
        ],
      ),
    );
  }
}

// --- Nav Bar Delegate ---
class _NavBarDelegate extends SliverPersistentHeaderDelegate {
  final VoidCallback onSignIn;
  final VoidCallback onGetStarted;

  const _NavBarDelegate({required this.onSignIn, required this.onGetStarted});

  @override
  Widget build(BuildContext context, double shrinkOffset, bool overlapsContent) {
    final opacity = (shrinkOffset / 100).clamp(0.0, 1.0);
    return Container(
      height: 72,
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.9 + 0.1 * opacity),
        border: Border(
          bottom: BorderSide(
            color: IntelCoreColors.metallic200.withValues(alpha: opacity),
            width: 1,
          ),
        ),
        boxShadow: opacity > 0.5 ? IntelCoreShadows.metallic : null,
      ),
      child: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: IntelCoreSpacing.lg),
          child: Row(
            children: [
              // Logo
              Row(
                children: [
                  Container(
                    width: 36,
                    height: 36,
                    decoration: BoxDecoration(
                      gradient: IntelCoreColors.primaryGradient,
                      borderRadius: BorderRadius.circular(IntelCoreRadius.md),
                    ),
                    child: const Icon(Icons.auto_awesome, color: Colors.white, size: 20),
                  ),
                  const SizedBox(width: IntelCoreSpacing.sm),
                  Text('IntelCore', style: IntelCoreTextStyles.titleLarge),
                ],
              ),
              const Spacer(),
              // Nav items (desktop only - hidden on mobile)
              if (MediaQuery.of(context).size.width > 768) ...[
                _NavItem(label: 'Features', onTap: () {}),
                _NavItem(label: 'Services', onTap: () {}),
                _NavItem(label: 'Pricing', onTap: () {}),
                _NavItem(label: 'About', onTap: () {}),
                _NavItem(label: 'Blog', onTap: () {}),
                _NavItem(label: 'Contact', onTap: () {}),
              ],
              const SizedBox(width: IntelCoreSpacing.md),
              // Auth buttons
              TextButton(onPressed: onSignIn, child: Text('Sign In', style: IntelCoreTextStyles.labelLarge.copyWith(color: IntelCoreColors.metallic600))),
              const SizedBox(width: IntelCoreSpacing.sm),
              IntelCoreButton.primary(text: 'Start Now', onPressed: onGetStarted, size: ButtonSize.small),
            ],
          ),
        ),
      ),
    );
  }

  @override
  double get maxExtent => 72;
  @override
  double get minExtent => 72;
  @override
  bool shouldRebuild(covariant SliverPersistentHeaderDelegate oldDelegate) => false;
}

class _NavItem extends StatelessWidget {
  final String label;
  final VoidCallback onTap;

  const _NavItem({required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: IntelCoreSpacing.md),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: IntelCoreSpacing.sm),
          child: Text(label, style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.metallic600)),
        ),
      ),
    );
  }
}
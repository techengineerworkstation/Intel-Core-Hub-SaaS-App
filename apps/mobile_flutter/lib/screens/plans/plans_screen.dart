// IntelCore Flutter App - Plans Screen
// Mirrors the web Checkout/Plans page with currency toggle and Paystack integration

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';
import '../../providers/app_provider.dart';
import '../../widgets/common/intelcore_widgets.dart';

class PlansScreen extends StatefulWidget {
  const PlansScreen({super.key});

  @override
  State<PlansScreen> createState() => _PlansScreenState();
}

class _PlansScreenState extends State<PlansScreen> {
  String _selectedPlan = 'pro';

  @override
  Widget build(BuildContext context) {
    final appProvider = context.watch<AppProvider>();
    final currency = appProvider.currency;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Plans & Pricing'),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => Navigator.of(context).pop(),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(IntelCoreSpacing.lg),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Back link
            TextButton.icon(
              onPressed: () => Navigator.of(context).pop(),
              icon: const Icon(Icons.arrow_back, size: 18),
              label: const Text('Back to Home'),
              style: TextButton.styleFrom(foregroundColor: IntelCoreColors.metallic600),
            ),

            // Header
            AnimatedSection(
              child: Center(
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 800),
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
                      Text('Choose the plan that fits', style: IntelCoreTextStyles.displaySmall, textAlign: TextAlign.center),
                      const SizedBox(height: IntelCoreSpacing.md),
                      Text(
                        'Choose your plan and pay securely with Paystack to get instant access.',
                        style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600),
                        textAlign: TextAlign.center,
                      ),
                    ],
                  ),
                ),
              ),
            ),

            const SizedBox(height: IntelCoreSpacing.lg),

            // Currency Toggle
            AnimatedSection(
              delay: const Duration(milliseconds: 100),
              child: Center(
                child: Container(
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
              ),
            ),

            const SizedBox(height: IntelCoreSpacing.xl),

            // Pricing Cards
            LayoutBuilder(
              builder: (context, constraints) {
                final crossAxisCount = constraints.maxWidth > 900 ? 3 : constraints.maxWidth > 600 ? 2 : 1;
                return GridView.count(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  crossAxisCount: crossAxisCount,
                  crossAxisSpacing: IntelCoreSpacing.lg,
                  mainAxisSpacing: IntelCoreSpacing.lg,
                  childAspectRatio: 0.85,
                  children: AppConstants.plans.entries.map((entry) {
                    final planKey = entry.key;
                    final plan = entry.value;
                    return AnimatedSection(
                      delay: Duration(milliseconds: AppConstants.plans.keys.toList().indexOf(planKey) * 100),
                      child: _PricingCard(
                        plan: plan,
                        currency: currency,
                        isSelected: _selectedPlan == planKey,
                        onTap: () {
                          setState(() => _selectedPlan = planKey);
                          _navigateToCheckout(planKey);
                        },
                      ),
                    );
                  }).toList(),
                );
              },
            ),

            const SizedBox(height: IntelCoreSpacing.xxl),

            // FAQ / Details
            AnimatedSection(
              delay: const Duration(milliseconds: 300),
              child: _buildDetailsSection(),
            ),

            const SizedBox(height: IntelCoreSpacing.xl),
          ],
        ),
      ),
    );
  }

  Widget _buildDetailsSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('What\'s Included', style: IntelCoreTextStyles.headlineLarge),
        const SizedBox(height: IntelCoreSpacing.xl),
        _DetailRow(title: 'Paystack Secure Payments', desc: 'All transactions processed via Paystack with bank-grade encryption. Cards from any country accepted.'),
        _DetailRow(title: 'Instant Access', desc: 'Account activated immediately after successful payment. No manual approval delays.'),
        _DetailRow(title: 'Cancel Anytime', desc: 'No long-term contracts. Cancel before your next billing cycle to avoid charges.'),
        _DetailRow(title: '14-Day Money Back', desc: 'Not satisfied? Request a full refund within 14 days of your first payment.'),
        _DetailRow(title: 'Dedicated Support', desc: 'Pro and Enterprise plans include priority support with guaranteed response times.'),
        _DetailRow(title: 'Custom Enterprise', desc: 'Need something different? Contact sales for custom contracts, on-premise, and SLA guarantees.'),
      ],
    );
  }

  Future<void> _navigateToCheckout(String planKey) async {
    // In production, this would open Paystack checkout
    // For now, navigate to auth if not authenticated
    final appProvider = context.read<AppProvider>();
    if (!appProvider.isAuthenticated) {
      Navigator.of(context).pushNamed('/auth', arguments: {'plan': planKey});
    } else {
      // Open Paystack checkout URL
      final url = Uri.parse('${CompanyInfo.edgeApiUrl}/paystack/checkout?plan=$planKey&currency=${appProvider.currency}');
      if (await canLaunchUrl(url)) {
        await launchUrl(url, mode: LaunchMode.externalApplication);
      }
    }
  }
}

class _PricingCard extends StatelessWidget {
  final Map<String, dynamic> plan;
  final String currency;
  final bool isSelected;
  final VoidCallback onTap;

  const _PricingCard({required this.plan, required this.currency, required this.isSelected, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final isPopular = plan['popular'] as bool;
    final price = currency == 'NGN' ? plan['priceNgn'] as int : plan['priceUsd'] as int;
    final currencySymbol = currency == 'NGN' ? '₦' : '\$';

    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
      child: IntelCoreCard(
        isPopular: isPopular || isSelected,
        padding: const EdgeInsets.all(IntelCoreSpacing.lg),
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
              variant: (isPopular || isSelected) ? ButtonVariant.primary : ButtonVariant.secondary,
              fullWidth: true,
              onPressed: onTap,
            ),
          ],
        ),
      ),
    );
  }
}

class _DetailRow extends StatelessWidget {
  final String title;
  final String desc;

  const _DetailRow({required this.title, required this.desc});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: IntelCoreSpacing.lg),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 44,
            height: 44,
            decoration: BoxDecoration(
              color: IntelCoreColors.primary100,
              borderRadius: BorderRadius.circular(IntelCoreRadius.md),
            ),
            child: const Icon(Icons.verified, size: 22, color: IntelCoreColors.primary600),
          ),
          const SizedBox(width: IntelCoreSpacing.md),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: IntelCoreTextStyles.titleMedium),
                const SizedBox(height: 4),
                Text(desc, style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
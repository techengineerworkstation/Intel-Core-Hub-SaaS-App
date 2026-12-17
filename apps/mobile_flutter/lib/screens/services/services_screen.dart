// IntelCore Flutter App - Services Screen
// Mirrors the web Services page with all 9 services

import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';
import '../../widgets/common/intelcore_widgets.dart';
import '../../widgets/animations/animated_widgets.dart';

class ServicesScreen extends StatefulWidget {
  const ServicesScreen({super.key});

  @override
  State<ServicesScreen> createState() => _ServicesScreenState();
}

class _ServicesScreenState extends State<ServicesScreen> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Services'),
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
                            const Icon(Icons.settings, size: 16, color: IntelCoreColors.primary700),
                            const SizedBox(width: 8),
                            Text('Integrated Services', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary700)),
                          ],
                        ),
                      ),
                      const SizedBox(height: IntelCoreSpacing.lg),
                      Text('Nine services, one platform', style: IntelCoreTextStyles.displaySmall, textAlign: TextAlign.center),
                      const SizedBox(height: IntelCoreSpacing.md),
                      Text(
                        'Each service is powerful alone. Together, they create an unfair advantage.',
                        style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600),
                        textAlign: TextAlign.center,
                      ),
                    ],
                  ),
                ),
              ),
            ),

            const SizedBox(height: IntelCoreSpacing.xl),

            // Services Grid
            LayoutBuilder(
              builder: (context, constraints) {
                final crossAxisCount = constraints.maxWidth > 900 ? 3 : constraints.maxWidth > 600 ? 2 : 1;
                return GridView.count(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  crossAxisCount: crossAxisCount,
                  crossAxisSpacing: IntelCoreSpacing.lg,
                  mainAxisSpacing: IntelCoreSpacing.lg,
                  childAspectRatio: 1.1,
                  children: AppConstants.features.asMap().entries.map((entry) {
                    final index = entry.key;
                    final service = entry.value;
                    return AnimatedSection(
                      delay: Duration(milliseconds: index * 50),
                      child: _ServiceCard(
                        title: service['title'] as String,
                        desc: service['desc'] as String,
                        iconName: service['icon'] as String,
                        tags: const ['Core Feature', 'Integrated', 'AI-Powered', 'Scalable'],
                      ),
                    );
                  }).toList(),
                );
              },
            ),

            const SizedBox(height: IntelCoreSpacing.xxl),

            // CTA
            AnimatedSection(
              delay: const Duration(milliseconds: 300),
              child: Center(
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 600),
                  child: IntelCoreCard(
                    padding: const EdgeInsets.all(IntelCoreSpacing.xl * 2),
                    child: Column(
                      children: [
                        Text('Ready to explore?', style: IntelCoreTextStyles.headlineMedium, textAlign: TextAlign.center),
                        const SizedBox(height: IntelCoreSpacing.md),
                        Text(
                          'Start your 14-day free trial and experience all nine services.',
                          style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600),
                          textAlign: TextAlign.center,
                        ),
                        const SizedBox(height: IntelCoreSpacing.xl),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            IntelCoreButton.primary(
                              text: 'Start Now',
                              icon: Icons.arrow_forward_rounded,
                              onPressed: () => Navigator.of(context).pushNamed('/auth', arguments: {'plan': 'pro'}),
                              size: ButtonSize.large,
                            ),
                            const SizedBox(width: IntelCoreSpacing.md),
                            IntelCoreButton.outline(
                              text: 'Contact Sales',
                              onPressed: () => _launchEmail(),
                              size: ButtonSize.large,
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),

            const SizedBox(height: IntelCoreSpacing.xl),
          ],
        ),
      ),
    );
  }

  Future<void> _launchEmail() async {
    final url = Uri.parse(CompanyInfo.mailtoUrl);
    if (await canLaunchUrl(url)) await launchUrl(url);
  }
}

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
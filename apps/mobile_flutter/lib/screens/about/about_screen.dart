// IntelCore Flutter App - About Screen
// Mirrors the web AboutIntelCore page with Composio Slack integration

import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';
import '../../providers/app_provider.dart';
import '../../widgets/common/intelcore_widgets.dart';

class AboutScreen extends StatefulWidget {
  const AboutScreen({super.key});

  @override
  State<AboutScreen> createState() => _AboutScreenState();
}

class _AboutScreenState extends State<AboutScreen> {
  // Integrations data
  static const _integrations = [
    {
      'name': 'Slack',
      'category': 'Communication',
      'description': 'Pipe KPI alerts, campaign results, CRM deal changes and security findings straight into any Slack channel — connected securely through Composio.',
      'status': 'available',
      'featured': true,
      'icon': Icons.chat_outlined,
    },
    {
      'name': 'Google Workspace',
      'category': 'Productivity',
      'description': 'Sync contacts, calendars and documents so your team works from one source of truth.',
      'status': 'coming-soon',
      'featured': false,
      'icon': Icons.workspace_premium_outlined,
    },
    {
      'name': 'Microsoft 365',
      'category': 'Productivity',
      'description': 'Outlook, Teams and SharePoint integration for enterprise workflows.',
      'status': 'coming-soon',
      'featured': false,
      'icon': Icons.window_outlined,
    },
    {
      'name': 'Zapier',
      'category': 'Automation',
      'description': 'Connect IntelCore to thousands of apps and automate repetitive work without code.',
      'status': 'coming-soon',
      'featured': false,
      'icon': Icons.auto_awesome_outlined,
    },
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('About IntelCore'),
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

            // Hero
            AnimatedSection(
              child: Center(
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 800),
                  child: Column(
                    children: [
                      Container(
                        width: 80,
                        height: 80,
                        decoration: BoxDecoration(
                          gradient: IntelCoreColors.primaryGradient,
                          borderRadius: BorderRadius.circular(IntelCoreRadius.xl),
                        ),
                        child: const Icon(Icons.auto_awesome, size: 40, color: Colors.white),
                      ),
                      const SizedBox(height: IntelCoreSpacing.lg),
                      Text('About IntelCore', style: IntelCoreTextStyles.displaySmall, textAlign: TextAlign.center),
                      const SizedBox(height: IntelCoreSpacing.md),
                      Text(
                        'We build enterprise intelligence platforms that unify data, automate marketing, and secure your digital assets.',
                        style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600),
                        textAlign: TextAlign.center,
                      ),
                    ],
                  ),
                ),
              ),
            ),

            const SizedBox(height: IntelCoreSpacing.xxl),

            // Mission & Vision
            AnimatedSection(
              delay: const Duration(milliseconds: 100),
              child: _buildSection(
                'Our Mission',
                'To democratize enterprise-grade intelligence for every business. We believe that advanced analytics, AI-powered automation, and robust security shouldn\'t be reserved for Fortune 500 companies.',
              ),
            ),

            const SizedBox(height: IntelCoreSpacing.xl),

            // Values
            AnimatedSection(
              delay: const Duration(milliseconds: 150),
              child: _buildValuesSection(),
            ),

            const SizedBox(height: IntelCoreSpacing.xxl),

            // Team/Stats
            AnimatedSection(
              delay: const Duration(milliseconds: 200),
              child: _buildTrustSection(),
            ),

            const SizedBox(height: IntelCoreSpacing.xxl),

            // Integrations Section
            AnimatedSection(
              delay: const Duration(milliseconds: 250),
              child: _buildIntegrationsSection(),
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
                        Text('Ready to get started?', style: IntelCoreTextStyles.headlineMedium, textAlign: TextAlign.center),
                        const SizedBox(height: IntelCoreSpacing.md),
                        Text(
                          'Join thousands of companies using IntelCore to transform their business intelligence.',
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

  Widget _buildSection(String title, String description) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title, style: IntelCoreTextStyles.headlineLarge),
        const SizedBox(height: IntelCoreSpacing.md),
        Text(description, style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600), maxLines: 3),
      ],
    );
  }

  Widget _buildValuesSection() {
    const values = [
      {'title': 'Data-Driven Decisions', 'desc': 'Every feature is built on real data, not assumptions. We empower you with actionable insights.', 'icon': Icons.analytics_outlined},
      {'title': 'Security First', 'desc': 'Enterprise-grade protection baked in. Your data stays yours, always encrypted and compliant.', 'icon': Icons.security_outlined},
      {'title': 'Unified Platform', 'desc': 'One platform, nine services. No more vendor juggling or integration headaches.', 'icon': Icons.hub_outlined},
      {'title': 'AI-Native', 'desc': 'Intelligence built-in, not bolted on. From chat agents to predictive analytics.', 'icon': Icons.psychology_outlined},
      {'title': 'Customer Obsessed', 'desc': 'Your success is our metric. 24/7 support, dedicated managers, and continuous improvement.', 'icon': Icons.favorite_outline},
      {'title': 'Innovation Led', 'desc': 'We ship weekly. New features, models, and integrations keep you ahead of the curve.', 'icon': Icons.rocket_launch_outlined},
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Our Values', style: IntelCoreTextStyles.headlineLarge),
        const SizedBox(height: IntelCoreSpacing.xl),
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
              children: values.asMap().entries.map((entry) {
                final index = entry.key;
                final value = entry.value;
                return AnimatedSection(
                  delay: Duration(milliseconds: index * 50),
                  child: IntelCoreCard(
                    padding: const EdgeInsets.all(IntelCoreSpacing.lg),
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
                          child: Icon(value['icon'] as IconData, size: 24, color: IntelCoreColors.primary600),
                        ),
                        const SizedBox(height: IntelCoreSpacing.md),
                        Text(value['title'] as String, style: IntelCoreTextStyles.titleMedium),
                        const SizedBox(height: IntelCoreSpacing.sm),
                        Text(value['desc'] as String, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic600)),
                      ],
                    ),
                  ),
                );
              }).toList(),
            );
          },
        ),
      ],
    );
  }

  Widget _buildTrustSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Trusted by Industry Leaders', style: IntelCoreTextStyles.headlineLarge),
        const SizedBox(height: IntelCoreSpacing.xl),
        LayoutBuilder(
          builder: (context, constraints) {
            final crossAxisCount = constraints.maxWidth > 600 ? 5 : 3;
            return GridView.count(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              crossAxisCount: crossAxisCount,
              crossAxisSpacing: IntelCoreSpacing.md,
              mainAxisSpacing: IntelCoreSpacing.md,
              childAspectRatio: 1.5,
              children: AppConstants.trustStats.map((stat) => IntelCoreCard(
                padding: const EdgeInsets.all(IntelCoreSpacing.lg),
                child: Center(
                  child: Column(
                    children: [
                      Text(stat['value']!, style: IntelCoreTextStyles.headlineMedium.copyWith(color: IntelCoreColors.primary600)),
                      const SizedBox(height: 4),
                      Text(stat['label']!, style: IntelCoreTextStyles.bodySmall, textAlign: TextAlign.center),
                    ],
                  ),
                ),
              )).toList(),
            );
          },
        ),
      ],
    );
  }

  Widget _buildIntegrationsSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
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
                  const Icon(Icons.bolt, size: 16, color: IntelCoreColors.primary700),
                  const SizedBox(width: 8),
                  Text('Integrations', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary700)),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: IntelCoreSpacing.lg),
        Text('Connected to Your Stack', style: IntelCoreTextStyles.headlineLarge),
        const SizedBox(height: IntelCoreSpacing.md),
        Text(
          'IntelCore plugs into the tools your team already uses. Every connection is authorised by the provider itself and can be revoked at any time.',
          style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600),
        ),
        const SizedBox(height: IntelCoreSpacing.xl),

        LayoutBuilder(
          builder: (context, constraints) {
            final crossAxisCount = constraints.maxWidth > 900 ? 2 : 1;
            return GridView.count(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              crossAxisCount: crossAxisCount,
              crossAxisSpacing: IntelCoreSpacing.lg,
              mainAxisSpacing: IntelCoreSpacing.lg,
              childAspectRatio: 1.3,
              children: _integrations.asMap().entries.map((entry) {
                final index = entry.key;
                final integration = entry.value;
                return AnimatedSection(
                  delay: Duration(milliseconds: index * 60),
                  child: _IntegrationCard(integration: integration),
                );
              }).toList(),
            );
          },
        ),
      ],
    );
  }

  Future<void> _launchEmail() async {
    final url = Uri.parse(CompanyInfo.mailtoUrl);
    if (await canLaunchUrl(url)) await launchUrl(url);
  }
}

class _IntegrationCard extends StatelessWidget {
  final Map<String, dynamic> integration;

  const _IntegrationCard({required this.integration});

  @override
  Widget build(BuildContext context) {
    final isFeatured = integration['featured'] as bool;
    final isAvailable = integration['status'] == 'available';
    final appProvider = context.watch<AppProvider>();

    return IntelCoreCard(
      isPopular: isFeatured,
      padding: const EdgeInsets.all(IntelCoreSpacing.lg),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  color: isFeatured ? IntelCoreColors.primary700 : IntelCoreColors.metallic100,
                  borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                ),
                child: Icon(
                  integration['icon'] as IconData,
                  size: 22,
                  color: isFeatured ? Colors.white : IntelCoreColors.metallic500,
                ),
              ),
              const SizedBox(width: IntelCoreSpacing.md),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(integration['name'] as String, style: IntelCoreTextStyles.titleMedium),
                    Text(integration['category'] as String, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic500)),
                  ],
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: isAvailable ? IntelCoreColors.success500.withValues(alpha: 0.1) : IntelCoreColors.metallic100,
                  borderRadius: BorderRadius.circular(IntelCoreRadius.full),
                ),
                child: Text(
                  isAvailable ? 'Available now' : 'Coming soon',
                  style: IntelCoreTextStyles.labelMedium.copyWith(
                    fontSize: 11,
                    color: isAvailable ? IntelCoreColors.success600 : IntelCoreColors.metallic500,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: IntelCoreSpacing.md),
          Text(
            integration['description'] as String,
            style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic600),
            maxLines: 4,
            overflow: TextOverflow.ellipsis,
          ),
          const Spacer(),
          const Divider(height: IntelCoreSpacing.lg),
          if (isAvailable && integration['name'] == 'Slack') ...[
            IntelCoreButton.primary(
              text: 'Connect Slack',
              icon: Icons.link,
              fullWidth: true,
              onPressed: () => _connectSlack(context, appProvider),
              size: ButtonSize.medium,
            ),
            const SizedBox(height: IntelCoreSpacing.sm),
            Row(
              children: [
                const Icon(Icons.verified, size: 14, color: IntelCoreColors.success500),
                const SizedBox(width: 6),
                Text('Secured by Composio OAuth', style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.success600)),
              ],
            ),
          ] else ...[
            IntelCoreButton.ghost(
              text: 'Request Integration',
              fullWidth: true,
              onPressed: () => _launchContact(),
              size: ButtonSize.medium,
            ),
          ],
        ],
      ),
    );
  }

  void _connectSlack(BuildContext context, AppProvider appProvider) async {
    if (!appProvider.isAuthenticated) {
      Navigator.of(context).pushNamed('/auth');
      return;
    }

    // Call edge API to get Composio link
    try {
      final response = await http.post(
        Uri.parse('${CompanyInfo.edgeApiUrl}/composio/link'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'toolkit': 'slack',
          'userId': appProvider.accessToken ?? 'unknown',
          'redirectUrl': '${CompanyInfo.website}/about',
        }),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final url = data['url'] as String?;
        if (url != null && await canLaunchUrl(Uri.parse(url))) {
          await launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);
        }
      }
    } catch (_) {
      // Handle error silently or show snackbar
    }
  }

  void _launchContact() async {
    final url = Uri.parse(CompanyInfo.mailtoUrl);
    if (await canLaunchUrl(url)) await launchUrl(url);
  }
}
// IntelCore Flutter App - Blog Screen
// Mirrors the web Blog page with clickable cards navigating to full articles

import 'package:flutter/material.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';
import '../../widgets/common/intelcore_widgets.dart';
import '../../widgets/animations/animated_widgets.dart';
import 'blog_post_screen.dart';

class BlogScreen extends StatefulWidget {
  const BlogScreen({super.key});

  @override
  State<BlogScreen> createState() => _BlogScreenState();
}

class _BlogScreenState extends State<BlogScreen> {
  // Blog posts data - mirrors web blogPosts.ts
  static const _posts = [
    {
      'slug': 'enterprise-intelligence-2024-trends',
      'title': 'Enterprise Intelligence Trends Shaping 2024',
      'excerpt': 'From AI-powered predictive analytics to real-time KPI dashboards, discover the key trends transforming how enterprises make decisions.',
      'author': 'Sarah Chen',
      'date': 'Dec 10, 2024',
      'category': 'Enterprise Intelligence',
      'readTime': '8 min read',
    },
    {
      'slug': 'marketing-automation-roi-guide',
      'title': 'The Complete Guide to Marketing Automation ROI',
      'excerpt': 'Learn how to measure and maximize return on investment from your marketing automation stack across email, social, and messaging channels.',
      'author': 'Marcus Johnson',
      'date': 'Dec 3, 2024',
      'category': 'Marketing',
      'readTime': '12 min read',
    },
    {
      'slug': 'security-vulnerability-assessment-best-practices',
      'title': 'Vulnerability Assessment Best Practices for Modern Apps',
      'excerpt': 'A comprehensive framework for continuous security testing, from automated scanning to manual penetration testing and remediation tracking.',
      'author': 'Dr. Elena Rodriguez',
      'date': 'Nov 26, 2024',
      'category': 'Security',
      'readTime': '10 min read',
    },
    {
      'slug': 'crm-pipeline-optimization-strategies',
      'title': 'CRM Pipeline Optimization Strategies That Close Deals',
      'excerpt': 'Proven techniques to streamline your sales pipeline, improve forecast accuracy, and increase close rates with intelligent automation.',
      'author': 'David Park',
      'date': 'Nov 19, 2024',
      'category': 'CRM',
      'readTime': '9 min read',
    },
    {
      'slug': 'ai-voice-agents-customer-support',
      'title': 'How AI Voice Agents Are Transforming Customer Support',
      'excerpt': 'Explore the latest advances in conversational AI and how voice agents are delivering 24/7 support with human-like interactions.',
      'author': 'Lisa Thompson',
      'date': 'Nov 12, 2024',
      'category': 'AI',
      'readTime': '7 min read',
    },
    {
      'slug': 'google-maps-local-seo-2024',
      'title': 'Google Maps Visibility: Local SEO Strategies for 2024',
      'excerpt': 'Master Google Business Profile optimization, review management, and local search ranking factors to dominate your market.',
      'author': 'James Wilson',
      'date': 'Nov 5, 2024',
      'category': 'SEO',
      'readTime': '11 min read',
    },
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Blog'),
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
                      Text('Blog', style: IntelCoreTextStyles.displaySmall),
                      const SizedBox(height: IntelCoreSpacing.md),
                      Text(
                        'Insights, updates, and guides from the IntelCore team on AI, security, and enterprise technology.',
                        style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600),
                        textAlign: TextAlign.center,
                      ),
                    ],
                  ),
                ),
              ),
            ),

            const SizedBox(height: IntelCoreSpacing.xl),

            // Blog Posts Grid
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
                  itemCount: _posts.length,
                  itemBuilder: (context, index) {
                    final post = _posts[index];
                    return AnimatedSection(
                      delay: Duration(milliseconds: index * 60),
                      child: _BlogPostCard(
                        post: post,
                        onTap: () => Navigator.of(context).pushNamed('/blog/${post['slug']}'),
                      ),
                    );
                  },
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}

class _BlogPostCard extends StatelessWidget {
  final Map<String, String> post;
  final VoidCallback onTap;

  const _BlogPostCard({required this.post, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
      child: IntelCoreCard(
        padding: const EdgeInsets.all(IntelCoreSpacing.lg),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: IntelCoreColors.primary100,
                    borderRadius: BorderRadius.circular(IntelCoreRadius.full),
                  ),
                  child: Text(
                    post['category']!,
                    style: IntelCoreTextStyles.labelMedium.copyWith(fontSize: 11, color: IntelCoreColors.primary700),
                  ),
                ),
                const Spacer(),
                Row(
                  children: [
                    const Icon(Icons.access_time, size: 12, color: IntelCoreColors.metallic400),
                    const SizedBox(width: 4),
                    Text(post['readTime']!, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic400, fontSize: 11)),
                  ],
                ),
              ],
            ),
            const SizedBox(height: IntelCoreSpacing.md),
            Text(
              post['title']!,
              style: IntelCoreTextStyles.titleMedium,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: IntelCoreSpacing.sm),
            Text(
              post['excerpt']!,
              style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic600),
              maxLines: 3,
              overflow: TextOverflow.ellipsis,
            ),
            const Spacer(),
            Row(
              children: [
                const Icon(Icons.person_outline, size: 14, color: IntelCoreColors.metallic500),
                const SizedBox(width: 4),
                Text(post['author']!, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic500)),
                const SizedBox(width: IntelCoreSpacing.md),
                const Icon(Icons.calendar_today_outlined, size: 14, color: IntelCoreColors.metallic500),
                const SizedBox(width: 4),
                Text(post['date']!, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic500)),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
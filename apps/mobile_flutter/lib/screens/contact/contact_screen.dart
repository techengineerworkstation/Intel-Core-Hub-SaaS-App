// IntelCore Flutter App - Contact Screen
// Mirrors the web Contact page with live map, form, and real contact info

import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:url_launcher/url_launcher.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';
import '../../widgets/common/intelcore_widgets.dart';
import '../../widgets/animations/animated_widgets.dart';

class ContactScreen extends StatefulWidget {
  const ContactScreen({super.key});

  @override
  State<ContactScreen> createState() => _ContactScreenState();
}

class _ContactScreenState extends State<ContactScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _emailController = TextEditingController();
  final _companyController = TextEditingController();
  final _phoneController = TextEditingController();
  final _messageController = TextEditingController();
  String _subject = 'general';

  bool _isSubmitting = false;
  String? _submitStatus; // 'success', 'error'
  String? _submitMessage;

  static const _subjects = [
    {'value': 'general', 'label': 'General Inquiry'},
    {'value': 'sales', 'label': 'Sales & Pricing'},
    {'value': 'support', 'label': 'Technical Support'},
    {'value': 'partnership', 'label': 'Partnership Opportunities'},
    {'value': 'careers', 'label': 'Careers'},
    {'value': 'press', 'label': 'Press & Media'},
    {'value': 'other', 'label': 'Other'},
  ];

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    _companyController.dispose();
    _phoneController.dispose();
    _messageController.dispose();
    super.dispose();
  }

  Future<void> _handleSubmit() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() {
      _isSubmitting = true;
      _submitStatus = null;
      _submitMessage = null;
    });

    try {
      // Call edge API to send email via Resend
      final response = await http.post(
        Uri.parse('${CompanyInfo.edgeApiUrl}/email'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'name': _nameController.text.trim(),
          'email': _emailController.text.trim(),
          'company': _companyController.text.trim(),
          'phone': _phoneController.text.trim(),
          'subject': _subject,
          'message': _messageController.text.trim(),
        }),
      );

      if (response.statusCode == 200) {
        setState(() {
          _submitStatus = 'success';
          _submitMessage = 'Message sent successfully! We\'ll get back to you within 24 hours.';
        });
        _formKey.currentState!.reset();
        _nameController.clear();
        _emailController.clear();
        _companyController.clear();
        _phoneController.clear();
        _messageController.clear();
        _subject = 'general';
      } else {
        throw Exception('Failed to send message');
      }
    } catch (e) {
      setState(() {
        _submitStatus = 'error';
        _submitMessage = 'Could not send message. Please email us directly at ${CompanyInfo.email}.';
      });
    } finally {
      if (mounted) setState(() => _isSubmitting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Contact Us'),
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
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: 56,
                    height: 56,
                    decoration: BoxDecoration(
                      color: IntelCoreColors.primary100,
                      borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                    ),
                    child: const Icon(Icons.public, size: 28, color: IntelCoreColors.primary600),
                  ),
                  const SizedBox(width: IntelCoreSpacing.lg),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Contact Us', style: IntelCoreTextStyles.headlineLarge),
                        const SizedBox(height: IntelCoreSpacing.sm),
                        Text(
                          'We\'d love to hear from you. Get in touch and we\'ll respond as soon as possible.',
                          style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: IntelCoreSpacing.xl),

            // Contact Info Cards
            AnimatedSection(
              delay: const Duration(milliseconds: 100),
              child: LayoutBuilder(
                builder: (context, constraints) {
                  final crossAxisCount = constraints.maxWidth > 800 ? 4 : constraints.maxWidth > 600 ? 2 : 1;
                  return GridView.count(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    crossAxisCount: crossAxisCount,
                    crossAxisSpacing: IntelCoreSpacing.lg,
                    mainAxisSpacing: IntelCoreSpacing.lg,
                    childAspectRatio: 1.3,
                    children: [
                      _ContactInfoCard(
                        icon: Icons.email_outlined,
                        title: 'Email Us',
                        value: CompanyInfo.email,
                        subtitle: 'We respond within 24 hours',
                        onTap: () => _launchEmail(),
                      ),
                      _ContactInfoCard(
                        icon: Icons.phone_outlined,
                        title: 'Call Us',
                        value: CompanyInfo.phone,
                        subtitle: CompanyInfo.hoursLabel,
                        onTap: () => _launchPhone(),
                      ),
                      _ContactInfoCard(
                        icon: Icons.chat_bubble_outline,
                        title: 'WhatsApp Business',
                        value: CompanyInfo.whatsapp,
                        subtitle: 'Chat with our team in real time',
                        onTap: () => _launchWhatsApp(),
                      ),
                      _ContactInfoCard(
                        icon: Icons.location_on_outlined,
                        title: 'Visit Us',
                        value: CompanyInfo.shortAddress,
                        subtitle: CompanyInfo.addressLine1,
                        onTap: () => _launchMaps(),
                      ),
                    ],
                  );
                },
              ),
            ),

            const SizedBox(height: IntelCoreSpacing.xxl),

            // Form + Map
            LayoutBuilder(
              builder: (context, constraints) {
                if (constraints.maxWidth > 900) {
                  return Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(flex: 1, child: _buildFormCard()),
                      const SizedBox(width: IntelCoreSpacing.xl),
                      Expanded(flex: 1, child: _buildMapCard()),
                    ],
                  );
                } else {
                  return Column(
                    children: [
                      _buildFormCard(),
                      const SizedBox(height: IntelCoreSpacing.xl),
                      _buildMapCard(),
                    ],
                  );
                }
              },
            ),

            const SizedBox(height: IntelCoreSpacing.xxl),

            // FAQs
            AnimatedSection(
              delay: const Duration(milliseconds: 200),
              child: _buildFaqSection(),
            ),

            const SizedBox(height: IntelCoreSpacing.xxl),

            // Business Hours
            AnimatedSection(
              delay: const Duration(milliseconds: 300),
              child: IntelCoreCard(
                padding: const EdgeInsets.all(IntelCoreSpacing.lg),
                child: Row(
                  children: [
                    Container(
                      width: 48,
                      height: 48,
                      decoration: BoxDecoration(
                        color: IntelCoreColors.primary100,
                        borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                      ),
                      child: const Icon(Icons.access_time, size: 24, color: IntelCoreColors.primary600),
                    ),
                    const SizedBox(width: IntelCoreSpacing.lg),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Business Hours', style: IntelCoreTextStyles.titleMedium),
                          Text(
                            '${CompanyInfo.hoursLabel} · ${CompanyInfo.hoursDetail}',
                            style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600),
                          ),
                        ],
                      ),
                    ),
                    ElevatedButton.icon(
                      onPressed: _launchWhatsApp,
                      icon: const Icon(Icons.chat_bubble_outline),
                      label: const Text('Chat on WhatsApp'),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: IntelCoreColors.whatsapp,
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(IntelCoreRadius.lg)),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFormCard() {
    return AnimatedSection(
      delay: const Duration(milliseconds: 150),
      child: IntelCoreCard(
        padding: const EdgeInsets.all(IntelCoreSpacing.xl),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: IntelCoreColors.primary100,
                    borderRadius: BorderRadius.circular(IntelCoreRadius.md),
                  ),
                  child: const Icon(Icons.send_outlined, size: 20, color: IntelCoreColors.primary600),
                ),
                const SizedBox(width: IntelCoreSpacing.md),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Send Us a Message', style: IntelCoreTextStyles.titleLarge),
                    Text('Delivered straight to ${CompanyInfo.email}', style: IntelCoreTextStyles.bodySmall),
                  ],
                ),
              ],
            ),
            const SizedBox(height: IntelCoreSpacing.xl),

            // Success/Error messages
            if (_submitStatus == 'success')
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(IntelCoreSpacing.md),
                margin: const EdgeInsets.only(bottom: IntelCoreSpacing.lg),
                decoration: BoxDecoration(
                  color: IntelCoreColors.success500.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(IntelCoreRadius.md),
                  border: Border.all(color: IntelCoreColors.success500.withValues(alpha: 0.3)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.check_circle, color: IntelCoreColors.success500),
                    const SizedBox(width: IntelCoreSpacing.md),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Message Sent Successfully!', style: IntelCoreTextStyles.labelLarge.copyWith(color: IntelCoreColors.success600)),
                          Text('We\'ll get back to you within 24 hours.', style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.success600)),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

            if (_submitStatus == 'error')
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(IntelCoreSpacing.md),
                margin: const EdgeInsets.only(bottom: IntelCoreSpacing.lg),
                decoration: BoxDecoration(
                  color: IntelCoreColors.error500.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(IntelCoreRadius.md),
                  border: Border.all(color: IntelCoreColors.error500.withValues(alpha: 0.3)),
                ),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.warning_amber, color: IntelCoreColors.error500),
                    const SizedBox(width: IntelCoreSpacing.md),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('We couldn\'t send that', style: IntelCoreTextStyles.labelLarge.copyWith(color: IntelCoreColors.error600)),
                          Text(_submitMessage ?? '', style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.error600)),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

            Form(
              key: _formKey,
              child: Column(
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: IntelCoreTextField(
                          label: 'Full Name',
                          hint: 'John Doe',
                          controller: _nameController,
                          validator: (v) => v?.trim().isEmpty == true ? 'Required' : (v!.length < 2 ? 'Min 2 chars' : null),
                        ),
                      ),
                      const SizedBox(width: IntelCoreSpacing.md),
                      Expanded(
                        child: IntelCoreTextField(
                          label: 'Email',
                          hint: 'john@company.com',
                          controller: _emailController,
                          keyboardType: TextInputType.emailAddress,
                          validator: (v) {
                            if (v?.trim().isEmpty == true) return 'Required';
                            if (!v!.contains('@')) return 'Invalid email';
                            return null;
                          },
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: IntelCoreSpacing.md),
                  Row(
                    children: [
                      Expanded(
                        child: IntelCoreTextField(
                          label: 'Company',
                          hint: 'Acme Inc.',
                          controller: _companyController,
                        ),
                      ),
                      const SizedBox(width: IntelCoreSpacing.md),
                      Expanded(
                        child: IntelCoreTextField(
                          label: 'Phone',
                          hint: CompanyInfo.phone,
                          controller: _phoneController,
                          keyboardType: TextInputType.phone,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: IntelCoreSpacing.md),
                  DropdownButtonFormField<String>(
                    value: _subject,
                    decoration: InputDecoration(
                      labelText: 'Subject',
                      labelStyle: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic500),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
                        borderSide: BorderSide(color: IntelCoreColors.metallic200),
                      ),
                      filled: true,
                      fillColor: IntelCoreColors.metallic50,
                      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
                    ),
                    items: _subjects.map((s) => DropdownMenuItem(
                      value: s['value'],
                      child: Text(s['label']!, style: IntelCoreTextStyles.bodyMedium),
                    )).toList(),
                    onChanged: (v) => setState(() => _subject = v ?? 'general'),
                  ),
                  const SizedBox(height: IntelCoreSpacing.md),
                  IntelCoreTextField(
                    label: 'Message',
                    hint: 'Tell us how we can help...',
                    controller: _messageController,
                    maxLines: 5,
                    validator: (v) => (v?.trim().length ?? 0) < 10 ? 'Min 10 characters' : null,
                  ),
                  const SizedBox(height: IntelCoreSpacing.lg),
                  IntelCoreButton.primary(
                    text: _isSubmitting ? 'Sending...' : 'Send Message',
                    icon: Icons.arrow_forward_rounded,
                    fullWidth: true,
                    isLoading: _isSubmitting,
                    onPressed: _handleSubmit,
                    size: ButtonSize.large,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildMapCard() {
    return AnimatedSection(
      delay: const Duration(milliseconds: 200),
      child: IntelCoreCard(
        padding: EdgeInsets.zero,
        child: Column(
          children: [
            // Google Maps iframe would go here - using a placeholder with launch button
            AspectRatio(
              aspectRatio: 16 / 9,
              child: Stack(
                children: [
                  // Placeholder for map
                  Container(
                    decoration: BoxDecoration(
                      color: IntelCoreColors.metallic100,
                      borderRadius: const BorderRadius.vertical(top: Radius.circular(IntelCoreRadius.lg)),
                    ),
                    child: Center(
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Icon(Icons.map_outlined, size: 64, color: IntelCoreColors.metallic400),
                          const SizedBox(height: IntelCoreSpacing.md),
                          Text('Google Maps', style: IntelCoreTextStyles.titleMedium.copyWith(color: IntelCoreColors.metallic500)),
                          Text('Tap to open in Maps', style: IntelCoreTextStyles.bodySmall),
                        ],
                      ),
                    ),
                  ),
                  // Overlay card with address
                  Positioned(
                    bottom: 16,
                    left: 16,
                    right: 16,
                    child: IntelCoreCard(
                      padding: const EdgeInsets.all(IntelCoreSpacing.lg),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Container(
                                width: 40,
                                height: 40,
                                decoration: BoxDecoration(
                                  color: IntelCoreColors.primary100,
                                  borderRadius: BorderRadius.circular(IntelCoreRadius.md),
                                ),
                                child: const Icon(Icons.location_on, size: 20, color: IntelCoreColors.primary600),
                              ),
                              const SizedBox(width: IntelCoreSpacing.md),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text('IntelCore Headquarters', style: IntelCoreTextStyles.titleSmall),
                                    Text(CompanyInfo.addressLine1, style: IntelCoreTextStyles.bodySmall),
                                    Text(CompanyInfo.shortAddress, style: IntelCoreTextStyles.bodySmall),
                                  ],
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: IntelCoreSpacing.md),
                          Wrap(
                            spacing: IntelCoreSpacing.sm,
                            runSpacing: IntelCoreSpacing.sm,
                            children: [
                              IntelCoreButton.secondary(
                                text: 'Directions',
                                icon: Icons.directions,
                                size: ButtonSize.small,
                                onPressed: _launchDirections,
                              ),
                              IntelCoreButton.ghost(
                                text: 'Email Us',
                                icon: Icons.email_outlined,
                                size: ButtonSize.small,
                                onPressed: _launchEmail,
                              ),
                              IntelCoreButton.primary(
                                text: 'Call Us',
                                icon: Icons.phone,
                                size: ButtonSize.small,
                                onPressed: _launchPhone,
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFaqSection() {
    const faqs = [
      {'q': 'How quickly do you respond to inquiries?', 'a': 'We typically respond to all inquiries within 24 hours during business days. Urgent support requests are prioritized.'},
      {'q': 'Can I schedule a demo?', 'a': 'Absolutely! Select "Sales & Pricing" as the subject and mention you\'d like a demo. Our team will reach out to schedule a personalized walkthrough.'},
      {'q': 'Do you offer on-premise deployment?', 'a': 'Yes, our Enterprise plan includes on-premise deployment options. Contact our sales team for requirements and pricing.'},
      {'q': 'What\'s your SLA for enterprise customers?', 'a': 'Enterprise customers receive 99.9% uptime SLA with 24/7 dedicated support, 1-hour response time for critical issues, and quarterly business reviews.'},
      {'q': 'Can I visit your office?', 'a': 'We welcome visitors by appointment only. Please schedule a visit through the contact form selecting "Sales & Pricing" as the subject.'},
      {'q': 'How do I report a security vulnerability?', 'a': 'Please email ${CompanyInfo.email} with the subject "Security" and full details. We run a responsible disclosure program and respond within 48 hours.'},
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Frequently Asked Questions', style: IntelCoreTextStyles.headlineLarge),
        const SizedBox(height: IntelCoreSpacing.xl),
        ...faqs.asMap().entries.map((entry) {
          final index = entry.key;
          final faq = entry.value;
          return AnimatedSection(
            delay: Duration(milliseconds: index * 50),
            child: IntelCoreCard(
              padding: const EdgeInsets.all(IntelCoreSpacing.lg),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(faq['q']!, style: IntelCoreTextStyles.titleMedium),
                  const SizedBox(height: IntelCoreSpacing.sm),
                  Text(faq['a']!, style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600)),
                ],
              ),
            ),
          );
        }),
      ],
    );
  }

  Future<void> _launchEmail() async {
    final url = Uri.parse(CompanyInfo.mailtoUrl);
    if (await canLaunchUrl(url)) await launchUrl(url);
  }

  Future<void> _launchPhone() async {
    final url = Uri.parse(CompanyInfo.telUrl);
    if (await canLaunchUrl(url)) await launchUrl(url);
  }

  Future<void> _launchWhatsApp() async {
    final url = Uri.parse(CompanyInfo.whatsappWithMessageUrl);
    if (await canLaunchUrl(url)) await launchUrl(url, mode: LaunchMode.externalApplication);
  }

  Future<void> _launchMaps() async {
    final url = Uri.parse(CompanyInfo.mapsSearchUrl);
    if (await canLaunchUrl(url)) await launchUrl(url, mode: LaunchMode.externalApplication);
  }

  Future<void> _launchDirections() async {
    final url = Uri.parse(CompanyInfo.mapsDirectionsUrl);
    if (await canLaunchUrl(url)) await launchUrl(url, mode: LaunchMode.externalApplication);
  }
}

// Contact Info Card
class _ContactInfoCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final String value;
  final String subtitle;
  final VoidCallback onTap;

  const _ContactInfoCard({
    required this.icon,
    required this.title,
    required this.value,
    required this.subtitle,
    required this.onTap,
  });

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
            Container(
              width: 44,
              height: 44,
              decoration: BoxDecoration(
                color: IntelCoreColors.primary100,
                borderRadius: BorderRadius.circular(IntelCoreRadius.md),
              ),
              child: Icon(icon, size: 22, color: IntelCoreColors.primary600),
            ),
            const Spacer(),
            Text(title, style: IntelCoreTextStyles.titleSmall),
            const SizedBox(height: IntelCoreSpacing.xs),
            Text(value, style: IntelCoreTextStyles.bodyMedium, maxLines: 1, overflow: TextOverflow.ellipsis),
            const SizedBox(height: IntelCoreSpacing.xs),
            Text(subtitle, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic500)),
          ],
        ),
      ),
    );
  }
}
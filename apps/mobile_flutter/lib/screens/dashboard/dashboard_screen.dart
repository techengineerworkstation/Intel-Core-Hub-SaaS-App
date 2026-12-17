// IntelCore Flutter App - Dashboard Screen
// Main authenticated dashboard with navigation and KPI overview

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';
import '../../providers/app_provider.dart';
import '../../widgets/common/intelcore_widgets.dart';
import '../../widgets/animations/animated_widgets.dart';

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  String _activeView = 'overview';
  String? _activeService;

  final _views = [
    {'id': 'overview', 'label': 'Overview', 'icon': Icons.dashboard_outlined},
    {'id': 'analytics', 'label': 'Analytics', 'icon': Icons.analytics_outlined},
    {'id': 'services', 'label': 'Services', 'icon': Icons.settings_outlined},
    {'id': 'settings', 'label': 'Settings', 'icon': Icons.person_outlined},
  ];

  final _services = [
    {'id': 'enterprise_intelligence', 'label': 'Enterprise Intelligence', 'icon': Icons.analytics_outlined},
    {'id': 'marketing', 'label': 'Marketing Automation', 'icon': Icons.campaign_outlined},
    {'id': 'ai_assistant', 'label': 'AI Assistant', 'icon': Icons.smart_toy_outlined},
    {'id': 'crm', 'label': 'CRM', 'icon': Icons.people_outline},
    {'id': 'vulnerability_assessment', 'label': 'Vulnerability Assessment', 'icon': Icons.security_outlined},
    {'id': 'google_maps', 'label': 'Google Maps', 'icon': Icons.map_outlined},
    {'id': 'employee_performance', 'label': 'Employee Performance', 'icon': Icons.trending_up_outlined},
  ];

  @override
  Widget build(BuildContext context) {
    final appProvider = context.watch<AppProvider>();

    if (!appProvider.isAuthenticated) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        Navigator.of(context).pushReplacementNamed('/auth');
      });
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    return Scaffold(
      body: Row(
        children: [
          // Sidebar (desktop) or Drawer (mobile)
          if (MediaQuery.of(context).size.width > 768) _buildSidebar() else const SizedBox.shrink(),

          // Main Content
          Expanded(
            child: Scaffold(
              appBar: MediaQuery.of(context).size.width <= 768
                  ? AppBar(
                      title: Text(_getCurrentTitle()),
                      leading: Builder(
                        builder: (context) => IconButton(
                          icon: const Icon(Icons.menu),
                          onPressed: () => Scaffold.of(context).openDrawer(),
                        ),
                      ),
                    )
                  : null,
              drawer: MediaQuery.of(context).size.width <= 768 ? _buildDrawer() : null,
              body: SingleChildScrollView(
                padding: const EdgeInsets.all(IntelCoreSpacing.lg),
                child: _buildContent(),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSidebar() {
    final appProvider = context.watch<AppProvider>();

    return Container(
      width: 280,
      decoration: BoxDecoration(
        color: Colors.white,
        border: Border(right: BorderSide(color: IntelCoreColors.metallic200)),
      ),
      child: Column(
        children: [
          // Logo
          Container(
            height: 80,
            padding: const EdgeInsets.all(IntelCoreSpacing.lg),
            decoration: BoxDecoration(
              border: Border(bottom: BorderSide(color: IntelCoreColors.metallic100)),
            ),
            child: Row(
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
                const SizedBox(width: IntelCoreSpacing.md),
                Text('IntelCore', style: IntelCoreTextStyles.titleLarge),
              ],
            ),
          ),

          // Navigation
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(IntelCoreSpacing.md),
              children: [
                Text('NAVIGATION', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.metallic400)),
                const SizedBox(height: IntelCoreSpacing.sm),
                ..._views.map((view) => _SidebarItem(
                  icon: view['icon'] as IconData,
                  label: view['label'] as String,
                  isActive: _activeView == view['id'],
                  onTap: () => setState(() {
                    _activeView = view['id'] as String;
                    _activeService = null;
                  }),
                )),
                const SizedBox(height: IntelCoreSpacing.lg),

                Text('SERVICES', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.metallic400)),
                const SizedBox(height: IntelCoreSpacing.sm),
                ..._services.map((service) => _SidebarItem(
                  icon: service['icon'] as IconData,
                  label: service['label'] as String,
                  isActive: _activeService == service['id'],
                  onTap: () => setState(() {
                    _activeService = service['id'] as String;
                    _activeView = 'services';
                  }),
                )),
              ],
            ),
          ),

          // User info
          Container(
            padding: const EdgeInsets.all(IntelCoreSpacing.md),
            decoration: BoxDecoration(
              border: Border(top: BorderSide(color: IntelCoreColors.metallic100)),
            ),
            child: Row(
              children: [
                CircleAvatar(
                  radius: 20,
                  backgroundColor: IntelCoreColors.primary100,
                  child: Text(
                    appProvider.userEmail?.substring(0, 1).toUpperCase() ?? 'U',
                    style: IntelCoreTextStyles.titleMedium.copyWith(color: IntelCoreColors.primary600),
                  ),
                ),
                const SizedBox(width: IntelCoreSpacing.md),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(appProvider.userEmail ?? 'User', style: IntelCoreTextStyles.labelMedium),
                      Text(appProvider.currentPlan?.toUpperCase() ?? 'STARTER', style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.primary600)),
                    ],
                  ),
                ),
                TextButton(
                  onPressed: () {
                    appProvider.signOut();
                    Navigator.of(context).pushReplacementNamed('/auth');
                  },
                  child: Text('Sign Out', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.error500)),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Drawer _buildDrawer() {
    return Drawer(
      child: Column(
        children: [
          DrawerHeader(
            decoration: BoxDecoration(gradient: IntelCoreColors.primaryGradient),
            child: Row(
              children: [
                Container(
                  width: 48,
                  height: 48,
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(IntelCoreRadius.md),
                  ),
                  child: const Icon(Icons.auto_awesome, color: Colors.white, size: 28),
                ),
                const SizedBox(width: IntelCoreSpacing.md),
                Text('IntelCore', style: IntelCoreTextStyles.titleLarge.copyWith(color: Colors.white)),
              ],
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(IntelCoreSpacing.md),
              children: [
                Text('NAVIGATION', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.metallic400)),
                const SizedBox(height: IntelCoreSpacing.sm),
                ..._views.map((view) => _SidebarItem(
                  icon: view['icon'] as IconData,
                  label: view['label'] as String,
                  isActive: _activeView == view['id'],
                  onTap: () {
                    setState(() {
                      _activeView = view['id'] as String;
                      _activeService = null;
                    });
                    Navigator.of(context).pop();
                  },
                )),
                const SizedBox(height: IntelCoreSpacing.lg),
                Text('SERVICES', style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.metallic400)),
                const SizedBox(height: IntelCoreSpacing.sm),
                ..._services.map((service) => _SidebarItem(
                  icon: service['icon'] as IconData,
                  label: service['label'] as String,
                  isActive: _activeService == service['id'],
                  onTap: () {
                    setState(() {
                      _activeService = service['id'] as String;
                      _activeView = 'services';
                    });
                    Navigator.of(context).pop();
                  },
                )),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildContent() {
    if (_activeService != null) {
      return _buildServiceView(_activeService!);
    }

    switch (_activeView) {
      case 'overview':
        return _buildOverview();
      case 'analytics':
        return _buildAnalytics();
      case 'settings':
        return _buildSettings();
      default:
        return _buildOverview();
    }
  }

  Widget _buildOverview() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Welcome header
        AnimatedSection(
          child: Row(
            children: [
              CircleAvatar(
                radius: 28,
                backgroundColor: IntelCoreColors.primary100,
                child: const Icon(Icons.auto_awesome, size: 28, color: IntelCoreColors.primary600),
              ),
              const SizedBox(width: IntelCoreSpacing.lg),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Welcome back!', style: IntelCoreTextStyles.headlineMedium),
                    Text('Here\'s what\'s happening with your business today.', style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600)),
                  ],
                ),
              ),
            ],
          ),
        ),

        const SizedBox(height: IntelCoreSpacing.xl),

        // KPI Cards
        AnimatedSection(
          delay: const Duration(milliseconds: 100),
          child: LayoutBuilder(
            builder: (context, constraints) {
              final crossAxisCount = constraints.maxWidth > 900 ? 4 : constraints.maxWidth > 600 ? 2 : 1;
              return GridView.count(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                crossAxisCount: crossAxisCount,
                crossAxisSpacing: IntelCoreSpacing.lg,
                mainAxisSpacing: IntelCoreSpacing.lg,
                childAspectRatio: 1.5,
                children: [
                  _KpiCard(title: 'Total Revenue', value: '₦12.4M', change: '+12.5%', trend: 'up', icon: Icons.attach_money),
                  _KpiCard(title: 'Active Users', value: '2,847', change: '+8.2%', trend: 'up', icon: Icons.people),
                  _KpiCard(title: 'Conversion Rate', value: '3.24%', change: '-0.3%', trend: 'down', icon: Icons.trending_up),
                  _KpiCard(title: 'Avg. Order Value', value: '₦45,200', change: '+5.1%', trend: 'up', icon: Icons.shopping_cart),
                ],
              );
            },
          ),
        ),

        const SizedBox(height: IntelCoreSpacing.xl),

        // Quick Actions
        AnimatedSection(
          delay: const Duration(milliseconds: 200),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Quick Actions', style: IntelCoreTextStyles.titleLarge),
              const SizedBox(height: IntelCoreSpacing.md),
              Wrap(
                spacing: IntelCoreSpacing.md,
                runSpacing: IntelCoreSpacing.md,
                children: [
                  _ActionButton(label: 'Upload Data', icon: Icons.upload_file, onTap: () {}),
                  _ActionButton(label: 'Run Scan', icon: Icons.security, onTap: () {}),
                  _ActionButton(label: 'Create Campaign', icon: Icons.campaign, onTap: () {}),
                  _ActionButton(label: 'View Reports', icon: Icons.assessment, onTap: () {}),
                ],
              ),
            ],
          ),
        ),

        const SizedBox(height: IntelCoreSpacing.xl),

        // Recent Activity
        AnimatedSection(
          delay: const Duration(milliseconds: 300),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text('Recent Activity', style: IntelCoreTextStyles.titleLarge),
                  TextButton(onPressed: () {}, child: Text('View All', style: IntelCoreTextStyles.labelMedium)),
                ],
              ),
              const SizedBox(height: IntelCoreSpacing.md),
              ...[
                {'title': 'New lead added', 'desc': 'Acme Corp entered pipeline', 'time': '2 min ago', 'icon': Icons.person_add, 'color': IntelCoreColors.primary500},
                {'title': 'Campaign sent', 'desc': 'Q4 Newsletter to 1,234 contacts', 'time': '15 min ago', 'icon': Icons.send, 'color': IntelCoreColors.success500},
                {'title': 'Security scan complete', 'desc': '3 vulnerabilities found', 'time': '1 hour ago', 'icon': Icons.warning, 'color': IntelCoreColors.warning500},
                {'title': 'Payment received', 'desc': '₦2.1M from GlobalTech Ltd', 'time': '3 hours ago', 'icon': Icons.payment, 'color': IntelCoreColors.primary500},
              ].map((activity) => _ActivityItem(
                title: activity['title'] as String,
                desc: activity['desc'] as String,
                time: activity['time'] as String,
                icon: activity['icon'] as IconData,
                color: activity['color'] as Color,
              )),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildAnalytics() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        AnimatedSection(
          child: Text('Analytics', style: IntelCoreTextStyles.headlineLarge),
        ),
        const SizedBox(height: IntelCoreSpacing.lg),
        IntelCoreCard(
          padding: const EdgeInsets.all(IntelCoreSpacing.xl),
          child: Center(
            child: Column(
              children: [
                const Icon(Icons.analytics_outlined, size: 64, color: IntelCoreColors.metallic400),
                const SizedBox(height: IntelCoreSpacing.md),
                Text('Analytics Dashboard', style: IntelCoreTextStyles.titleLarge),
                const SizedBox(height: IntelCoreSpacing.sm),
                Text('Connect your data sources to see detailed analytics and AI-powered insights.', style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600), textAlign: TextAlign.center),
                const SizedBox(height: IntelCoreSpacing.lg),
                IntelCoreButton.primary(text: 'Upload Data', icon: Icons.upload_file, onPressed: () {}),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildSettings() {
    final appProvider = context.watch<AppProvider>();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        AnimatedSection(
          child: Text('Settings', style: IntelCoreTextStyles.headlineLarge),
        ),
        const SizedBox(height: IntelCoreSpacing.lg),

        IntelCoreCard(
          padding: const EdgeInsets.all(IntelCoreSpacing.lg),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Account', style: IntelCoreTextStyles.titleMedium),
              const SizedBox(height: IntelCoreSpacing.md),
              _SettingRow(label: 'Email', value: appProvider.userEmail ?? 'Not set'),
              _SettingRow(label: 'Plan', value: appProvider.currentPlan?.toUpperCase() ?? 'STARTER'),
              _SettingRow(label: 'Subscription', value: appProvider.hasActiveSubscription ? 'Active' : 'Inactive'),
              const SizedBox(height: IntelCoreSpacing.lg),
              Text('Preferences', style: IntelCoreTextStyles.titleMedium),
              const SizedBox(height: IntelCoreSpacing.md),
              _SettingRow(
                label: 'Currency',
                value: appProvider.currency,
                trailing: DropdownButton<String>(
                  value: appProvider.currency,
                  items: ['NGN', 'USD'].map((c) => DropdownMenuItem(value: c, child: Text(c))).toList(),
                  onChanged: (v) => appProvider.setCurrency(v!),
                  underline: const SizedBox(),
                ),
              ),
              _SettingRow(
                label: 'Theme',
                value: appProvider.themeMode == ThemeMode.dark ? 'Dark' : appProvider.themeMode == ThemeMode.light ? 'Light' : 'System',
                trailing: DropdownButton<ThemeMode>(
                  value: appProvider.themeMode,
                  items: [
                    DropdownMenuItem(value: ThemeMode.light, child: const Text('Light')),
                    DropdownMenuItem(value: ThemeMode.dark, child: const Text('Dark')),
                    DropdownMenuItem(value: ThemeMode.system, child: const Text('System')),
                  ],
                  onChanged: (v) => appProvider.setThemeMode(v!),
                  underline: const SizedBox(),
                ),
              ),
            ],
          ),
        ),

        const SizedBox(height: IntelCoreSpacing.lg),

        // MFA Section
        IntelCoreCard(
          padding: const EdgeInsets.all(IntelCoreSpacing.lg),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  const Icon(Icons.security, color: IntelCoreColors.primary500),
                  const SizedBox(width: IntelCoreSpacing.md),
                  Text('Two-Factor Authentication', style: IntelCoreTextStyles.titleMedium),
                ],
              ),
              const SizedBox(height: IntelCoreSpacing.md),
              Text('Add an extra layer of security to your account.', style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600)),
              const SizedBox(height: IntelCoreSpacing.lg),
              Row(
                children: [
                  Expanded(child: IntelCoreButton.primary(text: 'Enable Email 2FA', icon: Icons.email, onPressed: () {})),
                  const SizedBox(width: IntelCoreSpacing.md),
                  Expanded(child: IntelCoreButton.secondary(text: 'Setup Authenticator', icon: Icons.verified_user, onPressed: () {})),
                ],
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildServiceView(String serviceId) {
    final service = _services.firstWhere((s) => s['id'] == serviceId);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        AnimatedSection(
          child: Row(
            children: [
              Container(
                width: 48,
                height: 48,
                decoration: BoxDecoration(
                  color: IntelCoreColors.primary100,
                  borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                ),
                child: Icon(service['icon'] as IconData, size: 24, color: IntelCoreColors.primary600),
              ),
              const SizedBox(width: IntelCoreSpacing.md),
              Text(service['label'] as String, style: IntelCoreTextStyles.headlineMedium),
            ],
          ),
        ),
        const SizedBox(height: IntelCoreSpacing.lg),
        IntelCoreCard(
          padding: const EdgeInsets.all(IntelCoreSpacing.xl),
          child: Center(
            child: Column(
              children: [
                const Icon(Icons.construction, size: 64, color: IntelCoreColors.metallic400),
                const SizedBox(height: IntelCoreSpacing.md),
                Text('${service['label']} Module', style: IntelCoreTextStyles.titleLarge),
                const SizedBox(height: IntelCoreSpacing.sm),
                Text('This service module is under active development. Full functionality coming soon.', style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600), textAlign: TextAlign.center),
              ],
            ),
          ),
        ),
      ],
    );
  }

  String _getCurrentTitle() {
    if (_activeService != null) {
      return _services.firstWhere((s) => s['id'] == _activeService)['label'] as String;
    }
    return _views.firstWhere((v) => v['id'] == _activeView)['label'] as String;
  }
}

class _SidebarItem extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool isActive;
  final VoidCallback onTap;

  const _SidebarItem({required this.icon, required this.label, required this.isActive, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(IntelCoreRadius.md),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: IntelCoreSpacing.md, vertical: IntelCoreSpacing.sm),
          decoration: BoxDecoration(
            color: isActive ? IntelCoreColors.primary50 : Colors.transparent,
            borderRadius: BorderRadius.circular(IntelCoreRadius.md),
            border: isActive ? Border.all(color: IntelCoreColors.primary200) : null,
          ),
          child: Row(
            children: [
              Icon(icon, size: 20, color: isActive ? IntelCoreColors.primary600 : IntelCoreColors.metallic500),
              const SizedBox(width: IntelCoreSpacing.md),
              Text(label, style: IntelCoreTextStyles.bodyMedium.copyWith(
                color: isActive ? IntelCoreColors.primary600 : IntelCoreColors.metallic700,
                fontWeight: isActive ? FontWeight.w600 : FontWeight.w400,
              )),
            ],
          ),
        ),
      ),
    );
  }
}

class _KpiCard extends StatelessWidget {
  final String title;
  final String value;
  final String change;
  final String trend;
  final IconData icon;

  const _KpiCard({required this.title, required this.value, required this.change, required this.trend, required this.icon});

  @override
  Widget build(BuildContext context) {
    final isUp = trend == 'up';
    return IntelCoreCard(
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
                child: Icon(icon, size: 20, color: IntelCoreColors.primary600),
              ),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                decoration: BoxDecoration(
                  color: isUp ? IntelCoreColors.success500.withOpacity(0.1) : IntelCoreColors.error500.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(IntelCoreRadius.full),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(isUp ? Icons.arrow_upward : Icons.arrow_downward, size: 10, color: isUp ? IntelCoreColors.success500 : IntelCoreColors.error500),
                    const SizedBox(width: 2),
                    Text(change, style: IntelCoreTextStyles.labelMedium.copyWith(fontSize: 10, color: isUp ? IntelCoreColors.success600 : IntelCoreColors.error600)),
                  ],
                ),
              ),
            ],
          ),
          const Spacer(),
          Text(value, style: IntelCoreTextStyles.headlineMedium.copyWith(fontSize: 28)),
          const SizedBox(height: IntelCoreSpacing.xs),
          Text(title, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic500)),
        ],
      ),
    );
  }
}

class _ActionButton extends StatelessWidget {
  final String label;
  final IconData icon;
  final VoidCallback onTap;

  const _ActionButton({required this.label, required this.icon, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return IntelCoreButton.secondary(
      text: label,
      icon: icon,
      onPressed: onTap,
      size: ButtonSize.medium,
    );
  }
}

class _ActivityItem extends StatelessWidget {
  final String title;
  final String desc;
  final String time;
  final IconData icon;
  final Color color;

  const _ActivityItem({required this.title, required this.desc, required this.time, required this.icon, required this.color});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: IntelCoreSpacing.md),
      child: Row(
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              color: color.withOpacity(0.1),
              borderRadius: BorderRadius.circular(IntelCoreRadius.md),
            ),
            child: Icon(icon, size: 20, color: color),
          ),
          const SizedBox(width: IntelCoreSpacing.md),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: IntelCoreTextStyles.labelMedium),
                Text(desc, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic500)),
              ],
            ),
          ),
          Text(time, style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic400)),
        ],
      ),
    );
  }
}

class _SettingRow extends StatelessWidget {
  final String label;
  final String value;
  final Widget? trailing;

  const _SettingRow({required this.label, required this.value, this.trailing});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: IntelCoreSpacing.md),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600)),
          Row(
            children: [
              Text(value, style: IntelCoreTextStyles.labelMedium),
              if (trailing != null) ...[const SizedBox(width: IntelCoreSpacing.md), trailing!],
            ],
          ),
        ],
      ),
    );
  }
}
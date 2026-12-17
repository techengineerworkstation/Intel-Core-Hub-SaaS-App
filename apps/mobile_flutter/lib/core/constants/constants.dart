// IntelCore Flutter App - Company Constants
// Single source of truth for contact info, addresses, links

class CompanyInfo {
  // Contact Email
  static const String email = 'contact@intelcorehub.sbs';

  // Phone Numbers
  static const String phone = '+2347010744142'; // Call Us
  static const String whatsapp = '+2349052933182'; // WhatsApp Business

  // Address
  static const String addressLine1 = 'Opposite H22B';
  static const String addressLine2 = 'Ademola Adedeji Street';
  static const String addressCity = 'Lekki County Homes, Lekki';
  static const String addressState = 'Lagos';
  static const String addressCountry = 'Nigeria';

  static String get fullAddress =>
      '$addressLine1, $addressLine2, $addressCity, $addressState, $addressCountry';

  static String get shortAddress => '$addressLine2, $addressCity';

  // Business Hours
  static const String hoursLabel = 'Mon–Fri 9AM–6PM WAT';
  static const String hoursDetail = 'Closed weekends & public holidays';

  // Social
  static const String website = 'https://intelcorehub.sbs';

  // URLs
  static String get mailtoUrl => 'mailto:$email?subject=Inquiry from IntelCore Website';
  static String get telUrl => 'tel:$phone';
  static String get whatsappUrl =>
      'https://wa.me/${whatsapp.replaceAll(RegExp(r'[^0-9]'), '')}';
  static String get whatsappWithMessageUrl {
    const message =
        'Hi IntelCore! I would like to know more about your platform.';
    return 'https://wa.me/${whatsapp.replaceAll(RegExp(r'[^0-9]'), '')}?text=${Uri.encodeComponent(message)}';
  }
  static String get mapsSearchUrl =>
      'https://www.google.com/maps/search/?api=1&query=${Uri.encodeComponent(fullAddress)}';
  static String get mapsDirectionsUrl =>
      'https://www.google.com/maps/dir/?api=1&destination=${Uri.encodeComponent(fullAddress)}';
  static String get mapsEmbedUrl =>
      'https://www.google.com/maps/embed/v1/place?q=${Uri.encodeComponent(fullAddress)}&key=YOUR_MAPS_API_KEY';

  // API Endpoints
  static const String edgeApiUrl =
      'https://intelcore-ai.intelcorehub-ai.workers.dev';
  static const String supabaseUrl = 'https://xncvbtkulhjdkuxdylam.supabase.co';
  static const String supabaseAnonKey =
      'sb_publishable_DLDqg67STOiG7lhQMlM_SQ_evR_wl_y';
}

class AppConstants {
  static const String appName = 'IntelCore';
  static const String appTagline = 'Enterprise Intelligence Hub';
  static const String supportEmail = CompanyInfo.email;
  static const String privacyPolicyUrl = '${CompanyInfo.website}/privacy-policy';
  static const String termsOfServiceUrl = '${CompanyInfo.website}/terms-conditions';

  // Pricing (Naira base, USD derived at 1377 NGN/USD)
  static const double ngnPerUsd = 1377.0;

  static const Map<String, Map<String, dynamic>> plans = {
    'starter': {
      'name': 'Starter',
      'priceNgn': 300000,
      'priceUsd': 218,
      'period': '/month',
      'description': 'Perfect for small teams getting started',
      'features': [
        'Enterprise Intelligence Dashboard',
        'KPI Tracking & AI Insights',
        'Up to 5 Data Sources',
        'Email Marketing (1,000 contacts)',
        'Basic CRM (500 contacts)',
        'Email Support',
      ],
      'popular': false,
      'ctaText': 'Start Now',
    },
    'pro': {
      'name': 'Professional',
      'priceNgn': 500000,
      'priceUsd': 363,
      'period': '/month',
      'description': 'For growing businesses that need more',
      'features': [
        'Everything in Starter',
        'Unlimited Data Sources',
        'Advanced AI Analysis',
        'Marketing Automation',
        'Meta Ads Integration',
        'Advanced CRM (10,000 contacts)',
        'AI Chat & Voice Agent',
        'Monthly Vulnerability Assessment',
        'Google Maps Optimization',
        'Priority Support',
      ],
      'popular': true,
      'ctaText': 'Start Now',
    },
    'enterprise': {
      'name': 'Enterprise',
      'priceNgn': 1000000,
      'priceUsd': 726,
      'period': '/month',
      'description': 'Full platform for large organizations',
      'features': [
        'Everything in Pro',
        'Meta Ads + Google Ads',
        'Custom Integrations',
        'Dedicated Account Manager',
        'Mobile App Development',
        'Web Design & Branding',
        'Custom Vulnerability Scanning',
        'SLA Guarantee',
        'On-Premise Deployment',
        '24/7 Phone Support',
      ],
      'popular': false,
      'ctaText': 'Contact Sales',
    },
  };

  // Features list (mirrors web)
  static const List<Map<String, dynamic>> features = [
    {
      'title': 'Enterprise Intelligence',
      'desc': 'Real-time KPI tracking, AI-driven insights, and automated reporting from all your data sources.',
      'icon': 'analytics',
    },
    {
      'title': 'Web Design & Development',
      'desc': 'Custom responsive websites with SEO optimization, CMS integration, and performance tuning.',
      'icon': 'web',
    },
    {
      'title': 'Marketing Automation',
      'desc': 'Multi-channel campaigns across Email, WhatsApp, Telegram, and all social platforms.',
      'icon': 'marketing',
    },
    {
      'title': 'AI Chat & Voice Agent',
      'desc': '24/7 intelligent conversational AI trained on your business capabilities and services.',
      'icon': 'ai',
    },
    {
      'title': 'CRM System',
      'desc': 'Complete customer relationship management with pipeline tracking and automated follow-ups.',
      'icon': 'crm',
    },
    {
      'title': 'Vulnerability Assessment',
      'desc': 'Comprehensive security scanning and remediation for web, network, API, and mobile apps.',
      'icon': 'security',
    },
    {
      'title': 'Mobile App Development',
      'desc': 'Cross-platform iOS and Android apps with app store deployment and push notifications.',
      'icon': 'mobile',
    },
    {
      'title': 'Google Maps Visibility',
      'desc': 'Optimize your Google Business Profile for maximum local search visibility and reviews.',
      'icon': 'maps',
    },
    {
      'title': 'Branding Services',
      'desc': 'Professional brand identity, logo design, style guides, and marketing collateral.',
      'icon': 'branding',
    },
  ];

  // Trust stats
  static const List<Map<String, String>> trustStats = [
    {'value': '10,000+', 'label': 'Businesses Served'},
    {'value': '99.9%', 'label': 'Uptime Guarantee'},
    {'value': '50+', 'label': 'Integrations'},
    {'value': '24/7', 'label': 'AI Support'},
    {'value': 'SOC 2', 'label': 'Certified'},
  ];

  // Navigation items
  static const List<String> navItems = [
    'Features',
    'Services',
    'Pricing',
    'About',
    'Blog',
    'Contact',
  ];
}
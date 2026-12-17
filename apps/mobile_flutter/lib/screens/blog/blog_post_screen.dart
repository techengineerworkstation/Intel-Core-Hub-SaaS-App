// IntelCore Flutter App - Blog Post Screen
// Full article view with rich content

import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';
import '../../widgets/common/intelcore_widgets.dart';
import '../../widgets/animations/animated_widgets.dart';

class BlogPostScreen extends StatefulWidget {
  final String slug;

  const BlogPostScreen({super.key, required this.slug});

  @override
  State<BlogPostScreen> createState() => _BlogPostScreenState();
}

class _BlogPostScreenState extends State<BlogPostScreen> {
  // Blog post content - mirrors web blogPosts.ts
  late final Map<String, dynamic> _post;

  @override
  void initState() {
    super.initState();
    _post = _getPost(widget.slug) ?? _getPost('enterprise-intelligence-2024-trends')!;
  }

  static Map<String, dynamic>? _getPost(String slug) {
    final posts = {
      'enterprise-intelligence-2024-trends': {
        'title': 'Enterprise Intelligence Trends Shaping 2024',
        'excerpt': 'From AI-powered predictive analytics to real-time KPI dashboards, discover the key trends transforming how enterprises make decisions.',
        'author': 'Sarah Chen',
        'date': 'Dec 10, 2024',
        'category': 'Enterprise Intelligence',
        'readTime': '8 min read',
        'body': [
          {'heading': 'The Rise of Unified Intelligence Platforms', 'paragraphs': [
            'Enterprise intelligence is undergoing a fundamental shift. Organizations are moving away from fragmented tool stacks—separate BI platforms, CRM analytics, marketing dashboards, and security monitoring tools—toward unified intelligence platforms that aggregate data from every business function into a single, coherent view.',
            'This convergence is driven by three factors: the explosion of data sources, the need for real-time decision-making, and the maturation of AI models that can synthesize heterogeneous data streams. Companies that adopt unified platforms report 40% faster decision cycles and 25% improvement in cross-functional alignment.',
          ]},
          {'heading': 'AI-Powered Predictive Analytics Goes Mainstream', 'paragraphs': [
            'Predictive analytics is no longer the domain of data science teams. Modern platforms embed machine learning directly into the analytics layer, allowing business users to generate forecasts, anomaly detection, and scenario modeling without writing code.',
            'The key enabler is automated feature engineering and model selection. Platforms now automatically test dozens of algorithms—from gradient boosting to neural networks—select the best performer, and continuously retrain as new data arrives. This democratization means marketing managers can predict campaign ROI, sales leaders can forecast pipeline with 90%+ accuracy, and operations can anticipate capacity constraints weeks in advance.',
          ], 'list': [
            'Automated model selection and hyperparameter tuning',
            'Continuous retraining with drift detection',
            'Explainable AI for regulatory compliance',
            'Integration with existing BI workflows',
          ]},
          {'heading': 'Real-Time KPI Dashboards Replace Monthly Reports', 'paragraphs': [
            'The monthly business review is being replaced by living dashboards that update in real-time. Stakeholders no longer wait for analysts to compile spreadsheets—they see current performance, trends, and alerts the moment data changes.',
            'This shift requires robust data pipelines that can ingest, transform, and visualize data with sub-minute latency. Modern platforms use streaming architectures (Kafka, Flink, or cloud-native equivalents) combined with in-memory OLAP engines to deliver interactive dashboards at scale.',
          ]},
          {'heading': 'Data Governance and Observability Become Critical', 'paragraphs': [
            'As data democratization expands, so does the need for governance. Organizations are implementing data contracts, lineage tracking, and quality monitoring to ensure that decisions are based on trustworthy data.',
            'Data observability platforms now automatically detect schema changes, volume anomalies, freshness delays, and distribution shifts. When an upstream system breaks a downstream dashboard, the platform alerts the data team before business users notice.',
          ]},
          {'heading': 'The Convergence of Operational and Analytical Workloads', 'paragraphs': [
            'Traditionally, operational databases (OLTP) and analytical warehouses (OLAP) were separate. Modern architectures blur this line with HTAP (Hybrid Transactional/Analytical Processing) systems that support both workloads on the same data.',
            'This enables use cases like real-time personalization, fraud detection at transaction time, and inventory optimization that reacts to live sales data. The boundary between "running the business" and "analyzing the business" is disappearing.',
          ]},
          {'heading': 'Preparing Your Organization for the Intelligence-First Future', 'paragraphs': [
            'The organizations that thrive in 2024 and beyond will be those that treat intelligence as a core competency, not a support function. This means investing in unified platforms, upskilling teams on AI-augmented analytics, and building a culture where every decision is data-informed.',
            'Start by auditing your current tool stack. Identify overlaps, gaps, and integration friction. Then evaluate unified platforms that can consolidate your intelligence workflows while maintaining the flexibility to integrate with specialized tools where needed.',
          ]},
        ],
      },
      'marketing-automation-roi-guide': {
        'title': 'The Complete Guide to Marketing Automation ROI',
        'excerpt': 'Learn how to measure and maximize return on investment from your marketing automation stack across email, social, and messaging channels.',
        'author': 'Marcus Johnson',
        'date': 'Dec 3, 2024',
        'category': 'Marketing',
        'readTime': '12 min read',
        'body': [
          {'heading': 'Defining Marketing Automation ROI', 'paragraphs': [
            'Marketing automation ROI is not just about cost savings—it\'s about revenue acceleration. The formula is straightforward: (Revenue Attributable to Automation - Total Cost of Ownership) / Total Cost of Ownership. But the nuance lies in what counts as "attributable revenue" and what goes into "total cost."',
            'Most organizations undercount costs (implementation, training, maintenance, integrations) and overcount revenue (attributing all pipeline to automation). A rigorous framework requires multi-touch attribution, clear baseline metrics, and controlled experiments.',
          ]},
          {'heading': 'The Four Pillars of Automation Value', 'paragraphs': [
            'Automation delivers value through four mechanisms: efficiency (doing more with less), effectiveness (better targeting and personalization), scale (reaching more prospects without linear cost growth), and intelligence (learning from every interaction to improve future ones).',
            'Efficiency gains are the easiest to measure—hours saved, manual tasks eliminated. Effectiveness requires A/B testing. Scale shows in pipeline growth without headcount growth. Intelligence compounds over time as models learn from more data.',
          ]},
          {'heading': 'Channel-Specific ROI Frameworks', 'paragraphs': [
            'Email automation ROI centers on deliverability, open rates, click-through rates, and conversion rates. The key metric is revenue per subscriber. WhatsApp and Telegram automation add conversational metrics: response rates, resolution times, and customer satisfaction scores.',
            'Social media automation ROI is trickier—brand awareness and engagement don\'t directly translate to revenue. Use proxy metrics: share of voice, sentiment trends, and assisted conversions. Meta and Google Ads automation ROI is the most direct: ROAS, CAC, and LTV:CAC ratios.',
          ]},
          {'heading': 'Building Your Measurement Infrastructure', 'paragraphs': [
            'Before optimizing ROI, you need measurement infrastructure: UTM parameters on every link, CRM integration for closed-loop reporting, marketing attribution model (last-touch, linear, time-decay, or algorithmic), and a dashboard that stakeholders trust.',
            'Invest in a customer data platform (CDP) or unified analytics layer that stitches together anonymous and known visitor behavior across channels. Without this, you\'re optimizing blind.',
          ]},
          {'heading': 'Optimization Playbooks by Maturity Stage', 'paragraphs': [
            'Stage 1 (Basic): Batch emails, simple drip campaigns. Focus: list hygiene, deliverability, basic segmentation. Target ROI: 3-5x.\nStage 2 (Intermediate): Behavioral triggers, multi-channel journeys, lead scoring. Focus: journey optimization, A/B testing, attribution. Target ROI: 5-10x.\nStage 3 (Advanced): Predictive send-time optimization, dynamic content, cross-channel orchestration. Focus: personalization at scale, incremental lift testing. Target ROI: 10-20x.\nStage 4 (AI-Native): Generative content, autonomous optimization, predictive lifetime value. Focus: continuous experimentation, causal inference. Target ROI: 20x+.',
          ]},
          {'heading': 'Common Pitfalls and How to Avoid Them', 'paragraphs': [
            'Pitfall 1: Automating bad processes. Fix: Optimize the process first, then automate.\nPitfall 2: Over-segmentation creating tiny audiences. Fix: Use predictive segments instead of rule-based ones.\nPitfall 3: Ignoring the creative layer. Fix: Invest in copy, design, and offer testing alongside automation.\nPitfall 4: Set-and-forget mentality. Fix: Quarterly automation audits with clear success metrics.',
          ]},
        ],
      },
      'security-vulnerability-assessment-best-practices': {
        'title': 'Vulnerability Assessment Best Practices for Modern Apps',
        'excerpt': 'A comprehensive framework for continuous security testing, from automated scanning to manual penetration testing and remediation tracking.',
        'author': 'Dr. Elena Rodriguez',
        'date': 'Nov 26, 2024',
        'category': 'Security',
        'readTime': '10 min read',
        'body': [
          {'heading': 'The Continuous Assessment Mindset', 'paragraphs': [
            'Vulnerability assessment is not a quarterly event—it\'s a continuous process. Modern applications deploy daily, infrastructure changes hourly, and new CVEs emerge constantly. Organizations that assess continuously reduce their mean time to remediate (MTTR) by 60% compared to periodic assessors.',
            'Continuous assessment requires automation at every layer: SAST in the IDE, DAST in CI/CD, container scanning in the registry, API fuzzing in staging, and runtime protection in production. The goal is to catch vulnerabilities before they reach production, not after.',
          ]},
          {'heading': 'Layered Scanning Strategy', 'paragraphs': [
            'No single scanner catches everything. A layered approach combines: Static Application Security Testing (SAST) for code-level issues, Dynamic Application Security Testing (DAST) for runtime vulnerabilities, Software Composition Analysis (SCA) for dependency risks, Infrastructure as Code (IaC) scanning for misconfigurations, and API security testing for contract violations.',
            'Each layer has different false positive rates, coverage gaps, and remediation workflows. Orchestrating them requires a unified platform that deduplicates findings, prioritizes by exploitability, and tracks remediation across the SDLC.',
          ]},
          {'heading': 'Prioritization: Beyond CVSS Scores', 'paragraphs': [
            'CVSS scores alone are insufficient for prioritization. A CVSS 9.8 vulnerability in an internal admin panel with no external exposure is lower risk than a CVSS 6.5 vulnerability in a public-facing payment API. Context-aware prioritization considers: asset criticality, exploit availability, threat intelligence, compensating controls, and business impact.',
            'Modern platforms enrich findings with runtime context—Is the vulnerable function actually called? Is the vulnerable container exposed to the internet? Does the vulnerability have a known exploit in the wild? This context reduces noise by 70% and focuses remediation on what matters.',
          ], 'list': [
            'Asset criticality mapping (crown jewels vs. commodity)',
            'Exploit availability and maturity (PoC, weaponized, actively exploited)',
            'Threat intelligence feeds (CISA KEV, vendor advisories)',
            'Compensating controls (WAF rules, network segmentation)',
            'Business impact quantification (revenue, compliance, reputation)',
          ]},
          {'heading': 'Remediation Tracking and SLA Management', 'paragraphs': [
            'Finding vulnerabilities is easy; fixing them is hard. Effective remediation requires: clear ownership assignment, SLA policies by severity (critical: 24h, high: 7d, medium: 30d, low: 90d), automated regression testing to prevent reintroduction, and executive visibility into risk posture.',
            'Integrate remediation tickets into engineering workflows (Jira, Linear, GitHub Issues) with automatic linking to findings. Use policy-as-code to enforce SLAs—block deployments that introduce known critical vulnerabilities.',
          ]},
          {'heading': 'Penetration Testing: The Human Element', 'paragraphs': [
            'Automated scanners miss logic flaws, business logic bypasses, and chained exploits. Annual penetration testing by skilled red teams complements continuous automation. Modern pen testing is collaborative: testers work with developers to understand the application, provide real-time feedback, and verify fixes.',
            'Consider continuous pen testing models where a dedicated team rotates through applications quarterly, providing deeper coverage than annual point-in-time assessments.',
          ]},
          {'heading': 'Building a Security Champions Program', 'paragraphs': [
            'Security cannot scale through a central team alone. Embed security champions in every engineering team—developers with security interest who receive training, act as liaisons, and advocate for secure practices. Champions programs reduce vulnerability density by 40% and accelerate remediation.',
            'Invest in champion training: secure coding workshops, threat modeling sessions, and tool mastery. Recognize and reward champions. Make security a shared responsibility, not a gatekeeper function.',
          ]},
        ],
      },
      'crm-pipeline-optimization-strategies': {
        'title': 'CRM Pipeline Optimization Strategies That Close Deals',
        'excerpt': 'Proven techniques to streamline your sales pipeline, improve forecast accuracy, and increase close rates with intelligent automation.',
        'author': 'David Park',
        'date': 'Nov 19, 2024',
        'category': 'CRM',
        'readTime': '9 min read',
        'body': [
          {'heading': 'Pipeline Hygiene: The Foundation', 'paragraphs': [
            'A cluttered pipeline is a lying pipeline. Stale deals, missing next steps, and inconsistent stages distort forecasts and waste rep time. The first optimization is hygiene: enforce stage definitions, require next steps on every opportunity, auto-age deals, and purge zombie opportunities quarterly.',
            'Implement a "pipeline health score" that tracks: data completeness (% of fields filled), velocity (days per stage), engagement (last activity recency), and qualification (MEDDIC/SPIN scores). Dashboards that surface unhealthy deals drive accountability.',
          ]},
          {'heading': 'Stage Design That Matches Your Buyer Journey', 'paragraphs': [
            'Generic stages (Prospecting, Qualification, Proposal, Negotiation, Closed) rarely match how your buyers actually buy. Map your stages to buyer milestones: Problem Recognized, Requirements Defined, Vendor Shortlisted, Business Case Built, Contract Reviewed. This alignment improves forecast accuracy because stages reflect buyer commitment, not seller activity.',
            'Add exit criteria for each stage—what must be true before a deal advances. This prevents premature advancement and creates coaching opportunities when reps skip criteria.',
          ]},
          {'heading': 'Intelligent Lead Scoring and Prioritization', 'paragraphs': [
            'Rule-based lead scoring (demographics + behavior) is static and often wrong. Predictive lead scoring uses historical win/loss data to identify patterns that correlate with conversion. Modern models incorporate firmographics, technographics, intent signals, engagement depth, and relationship strength.',
            'The output is not a score but a priority tier: "Engage Now," "Nurture," "Monitor." Reps focus on the top tier. Marketing nurtures the middle. The bottom tier is suppressed or recycled. This dynamic prioritization increases rep efficiency by 35%.',
          ]},
          {'heading': 'Forecast Accuracy Through Probabilistic Modeling', 'paragraphs': [
            'Traditional forecasting sums weighted pipeline (stage probability × deal value). This assumes stage probabilities are accurate and independent—they\'re not. Probabilistic forecasting uses Monte Carlo simulation: each deal gets a win probability distribution based on historical analogs, engagement signals, and rep track record. The simulation runs thousands of scenarios to produce a probability distribution of quarterly revenue.',
            'This approach produces forecast ranges (e.g., "80% confidence we\'ll hit \$2.1M-\$2.4M") rather than single numbers. Leadership can plan for best/worst cases. Rep-level forecasts aggregate to team forecasts with confidence intervals.',
          ]},
          {'heading': 'Automation That Accelerates Velocity', 'paragraphs': [
            'Velocity kills deals. Automation opportunities: auto-create follow-up tasks after meetings, auto-advance stages when exit criteria are met (e.g., contract sent → Negotiation), auto-enroll stalled deals in re-engagement sequences, auto-alert managers when deals stall beyond stage SLA, and auto-generate quotes from configured products.',
            'The key is automation that removes friction, not automation that creates noise. Every automated action should save a rep time or prevent a mistake. Measure automation adoption and iterate.',
          ]},
          {'heading': 'Coaching at Scale with Conversation Intelligence', 'paragraphs': [
            'Call recording and analysis (Gong, Chorus, or native) reveals what top performers do differently: talk-to-listen ratio, question patterns, objection handling, competitor mentions, and pricing discussion timing. Use these insights to build playbooks and coach the middle 60% of reps toward top-quartile behaviors.',
            'AI-powered coaching identifies coachable moments automatically: "Rep talked 80% of the time," "No next step set," "Competitor mentioned but not differentiated." Managers review flagged moments, not entire calls.',
          ]},
        ],
      },
      'ai-voice-agents-customer-support': {
        'title': 'How AI Voice Agents Are Transforming Customer Support',
        'excerpt': 'Explore the latest advances in conversational AI and how voice agents are delivering 24/7 support with human-like interactions.',
        'author': 'Lisa Thompson',
        'date': 'Nov 12, 2024',
        'category': 'AI',
        'readTime': '7 min read',
        'body': [
          {'heading': 'From IVR to Intelligent Voice Agents', 'paragraphs': [
            'Traditional IVR (Interactive Voice Response) systems frustrate customers with rigid menus, poor recognition, and dead ends. Modern AI voice agents use large language models (LLMs) combined with text-to-speech (TTS) and speech-to-text (STT) to conduct natural conversations. They understand intent, maintain context, and escalate seamlessly to humans when needed.',
            'The technology stack: STT (Whisper, Deepgram, or cloud APIs) → LLM (GPT-4, Claude, or fine-tuned open models) → TTS (ElevenLabs, Play.ht, or cloud APIs). Latency is the critical metric—end-to-end under 800ms feels natural. Edge deployment and model optimization achieve this.',
          ]},
          {'heading': 'Use Cases Beyond Basic Support', 'paragraphs': [
            'Voice agents now handle: appointment scheduling (checking real-time calendar availability), order status lookup (integrating with ERP/OMS), troubleshooting guided workflows (step-by-step with branching logic), payment processing (secure PCI-compliant flows), and proactive outreach (payment reminders, renewal notifications, satisfaction surveys).',
            'The key enabler is function calling—the LLM can invoke APIs (check_inventory, schedule_appointment, process_refund) and incorporate results into the conversation. This transforms voice agents from information providers to action takers.',
          ]},
          {'heading': 'Designing for Trust and Transparency', 'paragraphs': [
            'Customers must know they\'re talking to AI. Transparent disclosure ("Hi, I\'m an AI assistant") builds trust. Voice agents should: identify themselves upfront, offer human escalation at any point ("Press 0 or say \'agent\'"), maintain a consistent persona, and gracefully handle uncertainty ("I\'m not sure, let me transfer you").',
            'Privacy is paramount: no recording without consent, data retention policies clearly stated, PII redaction in logs, and compliance with GDPR, CCPA, and industry regulations (HIPAA for healthcare, PCI for payments).',
          ]},
          {'heading': 'Measuring Voice Agent Performance', 'paragraphs': [
            'Traditional metrics (AHT, FCR, CSAT) apply, but voice agents need additional metrics: containment rate (% resolved without human transfer), intent recognition accuracy, fallback rate (agent says "I don\'t understand"), latency (STT+LLM+TTS), and customer effort score (how hard was it to get help?).',
            'A/B test voice agents against human-only queues. Measure not just cost savings but customer outcomes. The best deployments use voice agents for Tier 1 (high-volume, low-complexity) and route complex issues to specialized human agents.',
          ]},
          {'heading': 'The Hybrid Future: AI + Human Collaboration', 'paragraphs': [
            'The future is not AI replacing humans—it\'s AI augmenting humans. Real-time agent assist: AI listens to calls, suggests responses, surfaces knowledge base articles, and auto-fills CRM fields. Post-call: AI generates summaries, extracts action items, and flags compliance risks. This hybrid model delivers 30% handle time reduction while maintaining or improving CSAT.',
            'Invest in the handoff experience. When a voice agent escalates, the human agent receives full context: conversation transcript, customer history, detected intent, and suggested next steps. The customer never repeats themselves.',
          ]},
        ],
      },
      'google-maps-local-seo-2024': {
        'title': 'Google Maps Visibility: Local SEO Strategies for 2024',
        'excerpt': 'Master Google Business Profile optimization, review management, and local search ranking factors to dominate your market.',
        'author': 'James Wilson',
        'date': 'Nov 5, 2024',
        'category': 'SEO',
        'readTime': '11 min read',
        'body': [
          {'heading': 'The Three Pillars of Local Search Ranking', 'paragraphs': [
            'Google\'s local algorithm weighs three primary factors: Relevance (how well your profile matches the search query), Distance (proximity to the searcher), and Prominence (how well-known and authoritative your business is). You can influence all three, but Distance is fixed by location.',
            'Relevance is optimized through: complete and accurate NAP (Name, Address, Phone), detailed service descriptions with keywords, correct category selection (primary + secondary), and regular posts/updates. Prominence is built through: review quantity/quality/recency, citation consistency across directories, website authority, and local link building.',
          ]},
          {'heading': 'Google Business Profile Optimization Checklist', 'paragraphs': [
            '1. Claim and verify your profile (video verification is now common).\n2. Ensure NAP matches your website and citations exactly.\n3. Select the most specific primary category (e.g., "Italian Restaurant" not "Restaurant").\n4. Add all applicable secondary categories.\n5. Write a 750-character description with primary keywords naturally.\n6. Upload 20+ high-quality photos (exterior, interior, team, products, menu).\n7. Set accurate hours (including special hours for holidays).\n8. Enable messaging and Q&A.\n9. Add products/services with prices.\n10. Connect Google Ads for local extensions.',
          ]},
          {'heading': 'Review Management at Scale', 'paragraphs': [
            'Reviews are the #1 prominence signal. Strategy: automate review requests via SMS/email after positive interactions (purchase, service completion, support resolution). Respond to every review within 24 hours—thank positive reviewers, address negative ones professionally. Flag fake/spam reviews for removal. Showcase top reviews on your website and social media.',
            'Monitor review velocity (new reviews per month) and sentiment trends. A sudden drop in rating often signals operational issues. Use review analytics to identify systemic problems (e.g., "slow service" mentions spike on weekends).',
          ]},
          {'heading': 'Local Content and On-Page SEO', 'paragraphs': [
            'Create location-specific landing pages for each service area: unique content, local keywords, embedded Google Map, local schema markup (LocalBusiness, Service, Review), and testimonials from nearby customers. Avoid duplicate content across location pages—each must have unique value.',
            'Blog about local events, community involvement, and area-specific guides. "Best coffee shops near [landmark]" content captures long-tail local intent. Partner with neighboring businesses for cross-promotion and local backlinks.',
          ]},
          {'heading': 'Citation Building and Data Consistency', 'paragraphs': [
            'Citations (mentions of your NAP on other sites) reinforce prominence. Submit to: Google Business Profile, Bing Places, Apple Maps, Yelp, Facebook, Yellow Pages, industry-specific directories (Avvo for lawyers, Healthgrades for doctors, TripAdvisor for hospitality), and local Chamber of Commerce. Use a citation management tool (BrightLocal, Whitespark, Yext) to audit and maintain consistency.',
            'Inconsistent NAP (suite vs. #, St. vs. Street, old phone number) confuses Google and dilutes prominence. Audit quarterly.',
          ]},
          {'heading': 'Advanced: Local Link Building and Entity Optimization', 'paragraphs': [
            'Local links from authoritative sites (local news, .gov, .edu, chambers, associations) boost prominence significantly. Tactics: sponsor local events/teams, host community workshops, provide expert quotes to local journalists, create local scholarship programs, and partner with complementary businesses for joint content.',
            'Entity optimization: ensure your business exists as a recognized entity in Google\'s Knowledge Graph. Claim your Knowledge Panel, add sameAs links (social profiles, Wikipedia, Crunchbase), and use structured data (Organization, LocalBusiness) on your website.',
          ]},
          {'heading': 'Measuring Local SEO Success', 'paragraphs': [
            'Track: Local Pack rankings for target keywords (use rank tracking tools with local simulation), Google Business Profile insights (searches, views, actions: calls, directions, website clicks), review volume/sentiment/velocity, citation accuracy score, and ultimately: foot traffic (if physical), calls, form submissions, and revenue attributed to local search.',
            'Set quarterly OKRs: "Improve Local Pack visibility for top 10 keywords from 40% to 70%," "Increase review velocity from 5 to 15/month," "Achieve 95% citation accuracy."',
          ]},
        ],
      },
    };
    return posts[slug];
  }

  @override
  Widget build(BuildContext context) {
    if (_post.isEmpty) {
      return Scaffold(
        appBar: AppBar(title: const Text('Article Not Found')),
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.article_outlined, size: 64, color: IntelCoreColors.metallic400),
              const SizedBox(height: IntelCoreSpacing.lg),
              Text('Article Not Found', style: IntelCoreTextStyles.headlineMedium),
              const SizedBox(height: IntelCoreSpacing.md),
              Text('The article you\'re looking for does not exist.', style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic600)),
              const SizedBox(height: IntelCoreSpacing.xl),
              IntelCoreButton.primary(
                text: 'Back to Blog',
                onPressed: () => Navigator.of(context).pop(),
              ),
            ],
          ),
        ),
      );
    }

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
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 800),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Back link
                TextButton.icon(
                  onPressed: () => Navigator.of(context).pop(),
                  icon: const Icon(Icons.arrow_back, size: 18),
                  label: const Text('Back to Blog'),
                  style: TextButton.styleFrom(foregroundColor: IntelCoreColors.metallic600),
                ),

                // Header
                AnimatedSection(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                            decoration: BoxDecoration(
                              color: IntelCoreColors.primary100,
                              borderRadius: BorderRadius.circular(IntelCoreRadius.full),
                            ),
                            child: Text(
                              _post['category'],
                              style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary700),
                            ),
                          ),
                          const SizedBox(width: IntelCoreSpacing.md),
                          Text(_post['readTime'], style: IntelCoreTextStyles.bodySmall.copyWith(color: IntelCoreColors.metallic400)),
                        ],
                      ),
                      const SizedBox(height: IntelCoreSpacing.md),
                      Text(_post['title'], style: IntelCoreTextStyles.displaySmall),
                      const SizedBox(height: IntelCoreSpacing.md),
                      Row(
                        children: [
                          const Icon(Icons.person_outline, size: 16, color: IntelCoreColors.metallic500),
                          const SizedBox(width: 4),
                          Text(_post['author'], style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic500)),
                          const SizedBox(width: IntelCoreSpacing.lg),
                          const Icon(Icons.calendar_today_outlined, size: 16, color: IntelCoreColors.metallic500),
                          const SizedBox(width: 4),
                          Text(_post['date'], style: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic500)),
                        ],
                      ),
                    ],
                  ),
                ),

                const SizedBox(height: IntelCoreSpacing.xl),

                // Excerpt
                AnimatedSection(
                  delay: const Duration(milliseconds: 100),
                  child: Container(
                    padding: const EdgeInsets.all(IntelCoreSpacing.lg),
                    decoration: BoxDecoration(
                      color: IntelCoreColors.primary50,
                      borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                      border: Border(
                        top: BorderSide(color: IntelCoreColors.primary100),
                        left: BorderSide(color: IntelCoreColors.primary500, width: 4),
                        right: BorderSide(color: IntelCoreColors.primary100),
                        bottom: BorderSide(color: IntelCoreColors.primary100),
                      ),
                    ),
                    child: Text(
                      _post['excerpt'],
                      style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic700, height: 1.7),
                    ),
                  ),
                ),

                const SizedBox(height: IntelCoreSpacing.xxl),

                // Body sections
                ...(_post['body'] as List).asMap().entries.map((entry) {
                  final index = entry.key;
                  final section = entry.value as Map<String, dynamic>;
                  return AnimatedSection(
                    delay: Duration(milliseconds: 150 + index * 50),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        if (section['heading'] != null) ...[
                          Text(section['heading'], style: IntelCoreTextStyles.headlineMedium),
                          const SizedBox(height: IntelCoreSpacing.md),
                        ],
                        ...(section['paragraphs'] as List<String>).map((p) => Padding(
                          padding: const EdgeInsets.only(bottom: IntelCoreSpacing.md),
                          child: Text(p, style: IntelCoreTextStyles.bodyLarge.copyWith(height: 1.8)),
                        )),
                        if (section['list'] != null) ...[
                          const SizedBox(height: IntelCoreSpacing.md),
                          ...(section['list'] as List<String>).map((item) => Padding(
                            padding: const EdgeInsets.only(bottom: IntelCoreSpacing.sm, left: IntelCoreSpacing.lg),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Icon(Icons.check_circle, size: 20, color: IntelCoreColors.success500),
                                const SizedBox(width: IntelCoreSpacing.md),
                                Expanded(child: Text(item, style: IntelCoreTextStyles.bodyMedium)),
                              ],
                            ),
                          )),
                        ],
                        const SizedBox(height: IntelCoreSpacing.xl),
                        if (index < (_post['body'] as List).length - 1)
                          Divider(color: IntelCoreColors.metallic200, thickness: 1),
                      ],
                    ),
                  );
                }),

                // Back to blog
                AnimatedSection(
                  delay: const Duration(milliseconds: 300),
                  child: Center(
                    child: TextButton.icon(
                      onPressed: () => Navigator.of(context).pop(),
                      icon: const Icon(Icons.arrow_back, size: 18),
                      label: const Text('Back to all articles'),
                      style: TextButton.styleFrom(foregroundColor: IntelCoreColors.metallic600),
                    ),
                  ),
                ),

                const SizedBox(height: IntelCoreSpacing.xl),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
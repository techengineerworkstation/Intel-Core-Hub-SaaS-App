// IntelCore Flutter App - Common Widgets
// Reusable UI components matching the web design system

import 'package:flutter/material.dart';
import '../../core/theme/theme.dart';
import '../../core/constants/constants.dart';

// --- Button Variants ---
enum ButtonVariant { primary, secondary, outline, ghost }
enum ButtonSize { small, medium, large }

class IntelCoreButton extends StatelessWidget {
  final String text;
  final IconData? icon;
  final VoidCallback? onPressed;
  final ButtonVariant variant;
  final ButtonSize size;
  final bool fullWidth;
  final bool isLoading;
  final Color? backgroundColor;
  final Color? foregroundColor;
  final Color? borderColor;

  const IntelCoreButton({
    super.key,
    required this.text,
    this.icon,
    this.onPressed,
    this.variant = ButtonVariant.primary,
    this.size = ButtonSize.medium,
    this.fullWidth = false,
    this.isLoading = false,
    this.backgroundColor,
    this.foregroundColor,
    this.borderColor,
  });

  const IntelCoreButton.primary({
    super.key,
    required this.text,
    this.icon,
    this.onPressed,
    this.size = ButtonSize.medium,
    this.fullWidth = false,
    this.isLoading = false,
    this.backgroundColor,
    this.foregroundColor,
    this.borderColor,
  }) : variant = ButtonVariant.primary;

  const IntelCoreButton.secondary({
    super.key,
    required this.text,
    this.icon,
    this.onPressed,
    this.size = ButtonSize.medium,
    this.fullWidth = false,
    this.isLoading = false,
    this.backgroundColor,
    this.foregroundColor,
    this.borderColor,
  }) : variant = ButtonVariant.secondary;

  const IntelCoreButton.outline({
    super.key,
    required this.text,
    this.icon,
    this.onPressed,
    this.size = ButtonSize.medium,
    this.fullWidth = false,
    this.isLoading = false,
    this.backgroundColor,
    this.foregroundColor,
    this.borderColor,
  }) : variant = ButtonVariant.outline;

  const IntelCoreButton.ghost({
    super.key,
    required this.text,
    this.icon,
    this.onPressed,
    this.size = ButtonSize.medium,
    this.fullWidth = false,
    this.isLoading = false,
    this.backgroundColor,
    this.foregroundColor,
    this.borderColor,
  }) : variant = ButtonVariant.ghost;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.extension<IntelCoreThemeExtension>()!;

    // Size configuration
    EdgeInsetsGeometry padding;
    double fontSize;
    double iconSize;
    BorderRadius radius;

    switch (size) {
      case ButtonSize.small:
        padding = const EdgeInsets.symmetric(horizontal: 16, vertical: 10);
        fontSize = 13;
        iconSize = 16;
        radius = BorderRadius.circular(IntelCoreRadius.md);
        break;
      case ButtonSize.medium:
        padding = const EdgeInsets.symmetric(horizontal: 24, vertical: 14);
        fontSize = 14;
        iconSize = 18;
        radius = BorderRadius.circular(IntelCoreRadius.lg);
        break;
      case ButtonSize.large:
        padding = const EdgeInsets.symmetric(horizontal: 32, vertical: 18);
        fontSize = 16;
        iconSize = 20;
        radius = BorderRadius.circular(IntelCoreRadius.lg);
        break;
    }

    // Variant configuration
    Color bgColor;
    Color fgColor;
    Color brdColor;
    BorderSide? borderSide;
    List<BoxShadow> shadows = [];

    switch (variant) {
      case ButtonVariant.primary:
        bgColor = backgroundColor ?? IntelCoreColors.primary500;
        fgColor = foregroundColor ?? Colors.white;
        brdColor = borderColor ?? IntelCoreColors.primary500;
        shadows = IntelCoreShadows.glow;
        break;
      case ButtonVariant.secondary:
        bgColor = backgroundColor ?? Colors.white;
        fgColor = foregroundColor ?? IntelCoreColors.primary500;
        brdColor = borderColor ?? IntelCoreColors.primary500;
        borderSide = BorderSide(color: brdColor, width: 1.5);
        break;
      case ButtonVariant.outline:
        bgColor = backgroundColor ?? Colors.transparent;
        fgColor = foregroundColor ?? IntelCoreColors.primary500;
        brdColor = borderColor ?? IntelCoreColors.primary500;
        borderSide = BorderSide(color: brdColor, width: 1.5);
        break;
      case ButtonVariant.ghost:
        bgColor = backgroundColor ?? Colors.transparent;
        fgColor = foregroundColor ?? IntelCoreColors.primary500;
        brdColor = borderColor ?? Colors.transparent;
        break;
    }

    final child = isLoading
        ? SizedBox(
            width: iconSize,
            height: iconSize,
            child: CircularProgressIndicator(
              strokeWidth: 2,
              valueColor: AlwaysStoppedAnimation<Color>(fgColor),
            ),
          )
        : Row(
            mainAxisSize: fullWidth ? MainAxisSize.max : MainAxisSize.min,
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              if (icon != null) ...[
                Icon(icon, size: iconSize, color: fgColor),
                const SizedBox(width: 8),
              ],
              Text(
                text,
                style: TextStyle(
                  fontSize: fontSize,
                  fontWeight: FontWeight.w600,
                  color: fgColor,
                  letterSpacing: 0.2,
                ),
              ),
            ],
          );

    Widget button = AnimatedContainer(
      duration: const Duration(milliseconds: 200),
      curve: Curves.easeOut,
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: radius,
        border: borderSide != null ? Border.fromBorderSide(borderSide!) : null,
        boxShadow: shadows,
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: isLoading ? null : onPressed,
          borderRadius: radius,
          child: Padding(padding: padding, child: child),
        ),
      ),
    );

    if (fullWidth) {
      button = SizedBox(width: double.infinity, child: button);
    }

    return button;
  }
}

// --- Card Widget ---
class IntelCoreCard extends StatefulWidget {
  final Widget child;
  final VoidCallback? onTap;
  final bool isPopular;
  final EdgeInsetsGeometry? padding;
  final List<BoxShadow>? shadows;
  final List<BoxShadow>? hoverShadows;

  const IntelCoreCard({
    super.key,
    required this.child,
    this.onTap,
    this.isPopular = false,
    this.padding,
    this.shadows,
    this.hoverShadows,
  });

  @override
  State<IntelCoreCard> createState() => _IntelCoreCardState();
}

class _IntelCoreCardState extends State<IntelCoreCard> with SingleTickerProviderStateMixin {
  late final AnimationController _hoverController;
  late final Animation<double> _hoverAnimation;
  bool _isHovered = false;

  @override
  void initState() {
    super.initState();
    _hoverController = AnimationController(
      duration: const Duration(milliseconds: 200),
      vsync: this,
    );
    _hoverAnimation = CurvedAnimation(parent: _hoverController, curve: Curves.easeOut);
  }

  @override
  void dispose() {
    _hoverController.dispose();
    super.dispose();
  }

  void _onHover(bool hovered) {
    setState(() => _isHovered = hovered);
    if (hovered) {
      _hoverController.forward();
    } else {
      _hoverController.reverse();
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;
    final colors = theme.extension<IntelCoreThemeExtension>()!;

    final baseShadows = widget.shadows ?? IntelCoreShadows.metallic;
    final hoverShadows = widget.hoverShadows ?? IntelCoreShadows.metallicLg;

    return MouseRegion(
      onEnter: widget.onTap != null ? (_) => _onHover(true) : null,
      onExit: widget.onTap != null ? (_) => _onHover(false) : null,
      child: AnimatedBuilder(
        animation: _hoverAnimation,
        builder: (context, _) {
          final shadow = BoxShadow.lerpList(baseShadows, hoverShadows, _hoverAnimation.value)!;
          final transform = Matrix4.identity()..translate(0.0, -8.0 * _hoverAnimation.value, 0.0);

          return Transform(
            transform: widget.onTap != null ? transform : Matrix4.identity(),
            child: AnimatedContainer(
              duration: const Duration(milliseconds: 200),
              curve: Curves.easeOut,
              decoration: BoxDecoration(
                color: isDark ? IntelCoreColors.metallic900 : Colors.white,
                borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                border: Border.all(
                  color: widget.isPopular
                      ? IntelCoreColors.primary300
                      : isDark
                          ? IntelCoreColors.metallic700
                          : IntelCoreColors.metallic200,
                  width: widget.isPopular ? 2 : 1,
                ),
                boxShadow: shadow,
              ),
              child: Material(
                color: Colors.transparent,
                child: InkWell(
                  onTap: widget.onTap,
                  borderRadius: BorderRadius.circular(IntelCoreRadius.lg),
                  child: Padding(
                    padding: widget.padding ?? const EdgeInsets.all(IntelCoreSpacing.lg),
                    child: widget.child,
                  ),
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}

// --- Input Field ---
class IntelCoreTextField extends StatelessWidget {
  final String label;
  final String? hint;
  final TextEditingController? controller;
  final String? Function(String?)? validator;
  final TextInputType keyboardType;
  final bool obscureText;
  final Widget? prefixIcon;
  final Widget? suffixIcon;
  final int? maxLines;
  final int? maxLength;
  final bool enabled;
  final VoidCallback? onTap;
  final void Function(String)? onChanged;
  final TextCapitalization textCapitalization;

  const IntelCoreTextField({
    super.key,
    required this.label,
    this.hint,
    this.controller,
    this.validator,
    this.keyboardType = TextInputType.text,
    this.obscureText = false,
    this.prefixIcon,
    this.suffixIcon,
    this.maxLines = 1,
    this.maxLength,
    this.enabled = true,
    this.onTap,
    this.onChanged,
    this.textCapitalization = TextCapitalization.none,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label, style: IntelCoreTextStyles.labelMedium),
        const SizedBox(height: 8),
        TextFormField(
          controller: controller,
          validator: validator,
          keyboardType: keyboardType,
          obscureText: obscureText,
          maxLines: maxLines,
          maxLength: maxLength,
          enabled: enabled,
          onTap: onTap,
          onChanged: onChanged,
          textCapitalization: textCapitalization,
          style: IntelCoreTextStyles.bodyMedium,
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: IntelCoreTextStyles.bodyMedium.copyWith(color: IntelCoreColors.metallic400),
            prefixIcon: prefixIcon,
            suffixIcon: suffixIcon,
            counterText: '',
          ),
        ),
      ],
    );
  }
}

// --- Section Header ---
class IntelCoreSectionHeader extends StatelessWidget {
  final String title;
  final String? subtitle;
  final String? badgeText;
  final IconData? badgeIcon;
  final Widget? action;
  final TextAlign textAlign;

  const IntelCoreSectionHeader({
    super.key,
    required this.title,
    this.subtitle,
    this.badgeText,
    this.badgeIcon,
    this.action,
    this.textAlign = TextAlign.center,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: textAlign == TextAlign.center ? CrossAxisAlignment.center : CrossAxisAlignment.start,
      children: [
        if (badgeText != null)
          Container(
            margin: const EdgeInsets.only(bottom: IntelCoreSpacing.md),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
            decoration: BoxDecoration(
              color: IntelCoreColors.primary50,
              borderRadius: BorderRadius.circular(IntelCoreRadius.full),
              border: Border.all(color: IntelCoreColors.primary100),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                if (badgeIcon != null) ...[
                  Icon(badgeIcon, size: 14, color: IntelCoreColors.primary700),
                  const SizedBox(width: 6),
                ],
                Text(badgeText!, style: IntelCoreTextStyles.labelMedium.copyWith(color: IntelCoreColors.primary700)),
              ],
            ),
          ),
        Text(title, style: IntelCoreTextStyles.headlineLarge, textAlign: textAlign),
        if (subtitle != null) ...[
          const SizedBox(height: IntelCoreSpacing.md),
          Text(subtitle!, style: IntelCoreTextStyles.bodyLarge.copyWith(color: IntelCoreColors.metallic600), textAlign: textAlign),
        ],
        if (action != null) ...[
          const SizedBox(height: IntelCoreSpacing.lg),
          action!,
        ],
      ],
    );
  }
}

// --- Animated Section Wrapper ---
class AnimatedSection extends StatefulWidget {
  final Widget child;
  final Duration delay;
  final Duration duration;
  final Curve curve;

  const AnimatedSection({
    super.key,
    required this.child,
    this.delay = Duration.zero,
    this.duration = const Duration(milliseconds: 600),
    this.curve = Curves.easeOutCubic,
  });

  @override
  State<AnimatedSection> createState() => _AnimatedSectionState();
}

class _AnimatedSectionState extends State<AnimatedSection> with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _fadeAnimation;
  late final Animation<Offset> _slideAnimation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(duration: widget.duration, vsync: this);
    _fadeAnimation = Tween(begin: 0.0, end: 1.0).animate(CurvedAnimation(parent: _controller, curve: widget.curve));
    _slideAnimation = Tween(begin: const Offset(0, 0.15), end: Offset.zero).animate(CurvedAnimation(parent: _controller, curve: widget.curve));

    Future.delayed(widget.delay, () {
      if (mounted) _controller.forward();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return FadeTransition(
      opacity: _fadeAnimation,
      child: SlideTransition(position: _slideAnimation, child: widget.child),
    );
  }
}

// --- Shimmer Loading ---
class ShimmerLoading extends StatefulWidget {
  final Widget child;
  final bool isLoading;
  final Color? baseColor;
  final Color? highlightColor;

  const ShimmerLoading({
    super.key,
    required this.child,
    required this.isLoading,
    this.baseColor,
    this.highlightColor,
  });

  @override
  State<ShimmerLoading> createState() => _ShimmerLoadingState();
}

class _ShimmerLoadingState extends State<ShimmerLoading> with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(duration: const Duration(milliseconds: 1500), vsync: this)..repeat();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (!widget.isLoading) return widget.child;

    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;
    final base = widget.baseColor ?? (isDark ? IntelCoreColors.metallic800 : IntelCoreColors.metallic200);
    final highlight = widget.highlightColor ?? (isDark ? IntelCoreColors.metallic700 : IntelCoreColors.metallic100);

    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        return ShaderMask(
          shaderCallback: (bounds) => LinearGradient(
            colors: [base, highlight, base],
            stops: const [0.0, 0.5, 1.0],
            begin: Alignment(-1.0 + 2.0 * _controller.value, 0),
            end: Alignment(1.0 + 2.0 * _controller.value, 0),
          ).createShader(bounds),
          blendMode: BlendMode.srcATop,
          child: widget.child,
        );
      },
    );
  }
}

// --- Badge ---
class IntelCoreBadge extends StatelessWidget {
  final String text;
  final Color? backgroundColor;
  final Color? textColor;
  final IconData? icon;
  final bool isDot;

  const IntelCoreBadge({
    super.key,
    required this.text,
    this.backgroundColor,
    this.textColor,
    this.icon,
    this.isDot = false,
  });

  @override
  Widget build(BuildContext context) {
    final bgColor = backgroundColor ?? IntelCoreColors.primary100;
    final fgColor = textColor ?? IntelCoreColors.primary700;

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(color: bgColor, borderRadius: BorderRadius.circular(IntelCoreRadius.full)),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (isDot)
            Container(
              width: 6,
              height: 6,
              margin: const EdgeInsets.only(right: 6),
              decoration: BoxDecoration(color: fgColor, shape: BoxShape.circle),
            )
          else if (icon != null)
            Padding(
              padding: const EdgeInsets.only(right: 4),
              child: Icon(icon, size: 12, color: fgColor),
            ),
          Text(text, style: IntelCoreTextStyles.labelMedium.copyWith(fontSize: 11, color: fgColor)),
        ],
      ),
    );
  }
}

// --- Trust Indicator ---
class TrustIndicator extends StatelessWidget {
  final String value;
  final String label;
  final IconData? icon;

  const TrustIndicator({super.key, required this.value, required this.label, this.icon});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        if (icon != null) Icon(icon, size: 28, color: IntelCoreColors.primary600),
        if (icon != null) const SizedBox(height: 8),
        Text(value, style: IntelCoreTextStyles.headlineMedium.copyWith(color: IntelCoreColors.primary600)),
        const SizedBox(height: 4),
        Text(label, style: IntelCoreTextStyles.bodySmall, textAlign: TextAlign.center),
      ],
    );
  }
}
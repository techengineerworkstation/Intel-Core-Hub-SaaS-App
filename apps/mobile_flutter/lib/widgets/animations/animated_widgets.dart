// IntelCore Flutter App - Animation Widgets
// Three.js-style background animations and micro-interactions

import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../../core/theme/theme.dart';

// --- Hero Background (Three.js-style particle field) ---
class HeroBackground extends StatefulWidget {
  final double intensity;
  final Widget? child;

  const HeroBackground({super.key, this.intensity = 1.0, this.child});

  @override
  State<HeroBackground> createState() => _HeroBackgroundState();
}

class _HeroBackgroundState extends State<HeroBackground> with TickerProviderStateMixin {
  late final AnimationController _controller;
  late final List<_Particle> _particles;
  late final List<_FlowLine> _flowLines;
  late final List<_Orb> _orbs;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(duration: const Duration(seconds: 20), vsync: this)..repeat();

    final particleCount = (3000 * widget.intensity).clamp(500, 5000).toInt();
    _particles = List.generate(particleCount, (_) => _Particle.random());

    final lineCount = (60 * widget.intensity).clamp(10, 100).toInt();
    _flowLines = List.generate(lineCount, (_) => _FlowLine.random());

    final orbCount = (widget.intensity > 0.7) ? 3 : 5;
    _orbs = List.generate(orbCount, (i) => _Orb.random(i));
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        final time = _controller.value * 20 * math.pi; // 0 to 20π over 20s
        return CustomPaint(
          painter: _HeroBackgroundPainter(
            particles: _particles,
            flowLines: _flowLines,
            orbs: _orbs,
            time: time,
            intensity: widget.intensity,
          ),
          child: widget.child,
        );
      },
    );
  }
}

class _HeroBackgroundPainter extends CustomPainter {
  final List<_Particle> particles;
  final List<_FlowLine> flowLines;
  final List<_Orb> orbs;
  final double time;
  final double intensity;

  _HeroBackgroundPainter({
    required this.particles,
    required this.flowLines,
    required this.orbs,
    required this.time,
    required this.intensity,
  });

  @override
  void paint(Canvas canvas, Size size) {
    // Draw orbs first (back layer)
    for (final orb in orbs) {
      _drawOrb(canvas, size, orb);
    }

    // Draw flow lines
    for (final line in flowLines) {
      _drawFlowLine(canvas, size, line);
    }

    // Draw particles
    for (final particle in particles) {
      _drawParticle(canvas, size, particle);
    }
  }

  void _drawOrb(Canvas canvas, Size size, _Orb orb) {
    final paint = Paint()
      ..shader = RadialGradient(
        colors: [
          (orb.isPrimary ? IntelCoreColors.primary500 : IntelCoreColors.primary700).withValues(alpha: 0.08 * intensity),
          (orb.isPrimary ? IntelCoreColors.primary400 : IntelCoreColors.primary600).withValues(alpha: 0.02 * intensity),
          Colors.transparent,
        ],
        stops: const [0.0, 0.5, 1.0],
      ).createShader(Rect.fromCircle(
        center: Offset(size.width * orb.x, size.height * orb.y),
        radius: orb.baseRadius * size.width * orb.currentScale,
      ))
      ..style = PaintingStyle.fill;

    canvas.drawCircle(
      Offset(size.width * orb.x, size.height * orb.y),
      orb.baseRadius * size.width * orb.currentScale,
      paint,
    );
  }

  void _drawFlowLine(Canvas canvas, Size size, _FlowLine line) {
    if (line.nodes.length < 2) return;

    final path = Path();
    final paint = Paint()
      ..color = IntelCoreColors.primary500.withValues(alpha: 0.1 * intensity)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.0
      ..strokeCap = StrokeCap.round;

    bool first = true;
    for (int i = 0; i < line.nodes.length; i++) {
      final node = line.nodes[i];
      final wave = math.sin(time * 0.5 + i * 0.8 + line.offset) * 0.5;
      final x = size.width * (node.x + wave * 0.02);
      final y = size.height * (node.y + wave * 0.02);

      if (first) {
        path.moveTo(x, y);
        first = false;
      } else {
        path.lineTo(x, y);
      }
    }

    canvas.drawPath(path, paint);
  }

  void _drawParticle(Canvas canvas, Size size, _Particle particle) {
    final centerX = size.width / 2;
    final centerY = size.height / 2;
    final maxRadius = math.min(size.width, size.height) * 0.6;
    // Orbital drift
    final angle = time * 0.05 * intensity + particle.distance * 0.1;
    final cosA = math.cos(angle);
    final sinA = math.sin(angle);

    final x = centerX + (particle.x * cosA - particle.z * sinA) * maxRadius;
    final y = centerY + particle.y * maxRadius + math.sin(time * 0.3 + particle.hue * 10) * 0.3 * intensity * maxRadius;

    if (x < -10 || x > size.width + 10 || y < -10 || y > size.height + 10) return;

    final opacity = (particle.alpha * (0.5 + 0.5 * math.sin(time * 2 + particle.hue * 5))).clamp(0.0, 1.0);
    final particleSize = particle.size * intensity * (0.8 + 0.2 * math.sin(time * 1.5 + particle.hue * 3));

    final paint = Paint()
      ..shader = RadialGradient(
        colors: [
          Color.lerp(IntelCoreColors.primary500, IntelCoreColors.primary700, particle.hue)!.withValues(alpha: opacity),
          Colors.transparent,
        ],
        stops: const [0.0, 1.0],
      ).createShader(Rect.fromCircle(center: Offset(x, y), radius: particleSize))
      ..style = PaintingStyle.fill;

    canvas.drawCircle(Offset(x, y), particleSize, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => true;
}

class _Particle {
  final double x, y, z; // Normalized -1 to 1
  final double size;
  final double alpha;
  final double hue;
  final double distance;

  _Particle({
    required this.x,
    required this.y,
    required this.z,
    required this.size,
    required this.alpha,
    required this.hue,
  }) : distance = math.sqrt(x * x + y * y + z * z);

  factory _Particle.random() {
    final radius = 0.3 + math.Random().nextDouble() * 0.7;
    final theta = math.Random().nextDouble() * 2 * math.pi;
    final phi = math.acos(2 * math.Random().nextDouble() - 1);

    return _Particle(
      x: radius * math.sin(phi) * math.cos(theta),
      y: radius * math.sin(phi) * math.sin(theta),
      z: radius * math.cos(phi),
      size: 0.5 + math.Random().nextDouble() * 1.5,
      alpha: 0.1 + math.Random().nextDouble() * 0.4,
      hue: math.Random().nextDouble(),
    );
  }
}

class _FlowLine {
  final List<_Node> nodes;
  final double offset;

  _FlowLine({required this.nodes, required this.offset});

  factory _FlowLine.random() {
    final nodeCount = 12;
    return _FlowLine(
      nodes: List.generate(nodeCount, (_) => _Node.random()),
      offset: math.Random().nextDouble() * 2 * math.pi,
    );
  }
}

class _Node {
  double x, y, z;
  final double vx, vy, vz;

  _Node({required this.x, required this.y, required this.z, required this.vx, required this.vy, required this.vz});

  factory _Node.random() {
    return _Node(
      x: (math.Random().nextDouble() - 0.5) * 0.8 + 0.1,
      y: (math.Random().nextDouble() - 0.5) * 0.8 + 0.1,
      z: (math.Random().nextDouble() - 0.5) * 0.8 + 0.1,
      vx: (math.Random().nextDouble() - 0.5) * 0.0002,
      vy: (math.Random().nextDouble() - 0.5) * 0.0002,
      vz: (math.Random().nextDouble() - 0.5) * 0.0002,
    );
  }
}

class _Orb {
  final double x, y;
  final double baseRadius;
  final double phase;
  final double speed;
  final bool isPrimary;
  late double currentScale;

  _Orb({
    required this.x,
    required this.y,
    required this.baseRadius,
    required this.phase,
    required this.speed,
    required this.isPrimary,
  }) : currentScale = 1.0;

  factory _Orb.random(int index) {
    return _Orb(
      x: 0.2 + math.Random().nextDouble() * 0.6,
      y: 0.2 + math.Random().nextDouble() * 0.6,
      baseRadius: 0.15 + index * 0.08,
      phase: math.Random().nextDouble() * 2 * math.pi,
      speed: 0.15 + math.Random().nextDouble() * 0.1,
      isPrimary: index % 2 == 0,
    );
  }
}

// --- Floating Particles Background (lighter variant) ---
class FloatingParticlesBackground extends StatefulWidget {
  final double intensity;
  final Widget? child;
  final Color? color;

  const FloatingParticlesBackground({super.key, this.intensity = 0.5, this.child, this.color});

  @override
  State<FloatingParticlesBackground> createState() => _FloatingParticlesBackgroundState();
}

class _FloatingParticlesBackgroundState extends State<FloatingParticlesBackground> with TickerProviderStateMixin {
  late final AnimationController _controller;
  late final List<_SimpleParticle> _particles;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(duration: const Duration(seconds: 30), vsync: this)..repeat();

    final count = (1000 * widget.intensity).clamp(100, 2000).toInt();
    _particles = List.generate(count, (_) => _SimpleParticle.random());
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        return CustomPaint(
          painter: _SimpleParticlePainter(
            particles: _particles,
            time: _controller.value * 30 * math.pi,
            intensity: widget.intensity,
            color: widget.color ?? IntelCoreColors.primary500,
          ),
          child: widget.child,
        );
      },
    );
  }
}

class _SimpleParticlePainter extends CustomPainter {
  final List<_SimpleParticle> particles;
  final double time;
  final double intensity;
  final Color color;

  _SimpleParticlePainter({required this.particles, required this.time, required this.intensity, required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    for (final particle in particles) {
      final x = size.width * (particle.x + math.sin(time * particle.speedX + particle.phaseX) * 0.02);
      final y = size.height * (particle.y + math.cos(time * particle.speedY + particle.phaseY) * 0.02);

      if (x < -10 || x > size.width + 10 || y < -10 || y > size.height + 10) continue;

      final opacity = particle.alpha * (0.5 + 0.5 * math.sin(time * 0.5 + particle.phaseX));
      final radius = particle.size * intensity;

      final paint = Paint()
        ..color = color.withValues(alpha: opacity)
        ..style = PaintingStyle.fill;

      canvas.drawCircle(Offset(x, y), radius, paint);
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => true;
}

class _SimpleParticle {
  final double x, y;
  final double size;
  final double alpha;
  final double speedX, speedY;
  final double phaseX, phaseY;

  _SimpleParticle({
    required this.x,
    required this.y,
    required this.size,
    required this.alpha,
    required this.speedX,
    required this.speedY,
    required this.phaseX,
    required this.phaseY,
  });

  factory _SimpleParticle.random() {
    return _SimpleParticle(
      x: math.Random().nextDouble(),
      y: math.Random().nextDouble(),
      size: 0.5 + math.Random().nextDouble() * 2.0,
      alpha: 0.05 + math.Random().nextDouble() * 0.15,
      speedX: 0.05 + math.Random().nextDouble() * 0.15,
      speedY: 0.05 + math.Random().nextDouble() * 0.15,
      phaseX: math.Random().nextDouble() * 2 * math.pi,
      phaseY: math.Random().nextDouble() * 2 * math.pi,
    );
  }
}

// --- Staggered Animation Helpers ---
class StaggeredList extends StatelessWidget {
  final List<Widget> children;
  final Duration delay;
  final Duration duration;
  final Axis direction;
  final double spacing;
  final CrossAxisAlignment crossAxisAlignment;

  const StaggeredList({
    super.key,
    required this.children,
    this.delay = const Duration(milliseconds: 60),
    this.duration = const Duration(milliseconds: 500),
    this.direction = Axis.vertical,
    this.spacing = 16,
    this.crossAxisAlignment = CrossAxisAlignment.start,
  });

  @override
  Widget build(BuildContext context) {
    if (direction == Axis.vertical) {
      return Column(
        crossAxisAlignment: crossAxisAlignment,
        children: children.asMap().entries.map((entry) {
          final index = entry.key;
          final child = entry.value;
          return Padding(
            padding: EdgeInsets.only(bottom: index == children.length - 1 ? 0 : spacing),
            child: _StaggeredItem(index: index, delay: delay, duration: duration, child: child),
          );
        }).toList(),
      );
    } else {
      return Row(
        crossAxisAlignment: crossAxisAlignment,
        children: children.asMap().entries.map((entry) {
          final index = entry.key;
          final child = entry.value;
          return Padding(
            padding: EdgeInsets.only(right: index == children.length - 1 ? 0 : spacing),
            child: _StaggeredItem(index: index, delay: delay, duration: duration, child: child),
          );
        }).toList(),
      );
    }
  }
}

class _StaggeredItem extends StatefulWidget {
  final int index;
  final Duration delay;
  final Duration duration;
  final Widget child;

  const _StaggeredItem({required this.index, required this.delay, required this.duration, required this.child});

  @override
  State<_StaggeredItem> createState() => _StaggeredItemState();
}

class _StaggeredItemState extends State<_StaggeredItem> with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _fadeAnimation;
  late final Animation<Offset> _slideAnimation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(duration: widget.duration, vsync: this);
    _fadeAnimation = Tween(begin: 0.0, end: 1.0).animate(CurvedAnimation(parent: _controller, curve: Curves.easeOutCubic));
    _slideAnimation = Tween(begin: const Offset(0, 0.2), end: Offset.zero).animate(CurvedAnimation(parent: _controller, curve: Curves.easeOutCubic));

    Future.delayed(widget.delay * widget.index, () {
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

// --- Micro-interaction: Pressable Scale ---
class PressableScale extends StatefulWidget {
  final Widget child;
  final VoidCallback? onTap;
  final double scaleFactor;
  final Duration duration;

  const PressableScale({
    super.key,
    required this.child,
    this.onTap,
    this.scaleFactor = 0.96,
    this.duration = const Duration(milliseconds: 100),
  });

  @override
  State<PressableScale> createState() => _PressableScaleState();
}

class _PressableScaleState extends State<PressableScale> with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _scaleAnimation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(duration: widget.duration, vsync: this);
    _scaleAnimation = Tween(begin: 1.0, end: widget.scaleFactor).animate(CurvedAnimation(parent: _controller, curve: Curves.easeOut));
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _onTapDown(_) => _controller.forward();
  void _onTapUp(_) => _controller.reverse();
  void _onTapCancel() => _controller.reverse();

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTapDown: _onTapDown,
      onTapUp: _onTapUp,
      onTapCancel: _onTapCancel,
      onTap: widget.onTap,
      child: AnimatedBuilder(
        animation: _scaleAnimation,
        builder: (context, child) => Transform.scale(scale: _scaleAnimation.value, child: child),
        child: widget.child,
      ),
    );
  }
}

// --- Hover Glow Effect ---
class HoverGlow extends StatefulWidget {
  final Widget child;
  final Color glowColor;
  final double borderRadius;
  final double glowRadius;

  const HoverGlow({
    super.key,
    required this.child,
    this.glowColor = IntelCoreColors.primary500,
    this.borderRadius = 16,
    this.glowRadius = 24,
  });

  @override
  State<HoverGlow> createState() => _HoverGlowState();
}

class _HoverGlowState extends State<HoverGlow> with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _glowAnimation;
  bool _isHovered = false;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(duration: const Duration(milliseconds: 300), vsync: this);
    _glowAnimation = Tween(begin: 0.0, end: 1.0).animate(CurvedAnimation(parent: _controller, curve: Curves.easeOut));
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onEnter: (_) => _onHover(true),
      onExit: (_) => _onHover(false),
      child: AnimatedBuilder(
        animation: _glowAnimation,
        builder: (context, _) {
          return Container(
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(widget.borderRadius),
              boxShadow: _isHovered
                  ? [
                      BoxShadow(
                        color: widget.glowColor.withValues(alpha: 0.3 * _glowAnimation.value),
                        blurRadius: widget.glowRadius * _glowAnimation.value,
                        spreadRadius: 0,
                      ),
                    ]
                  : null,
            ),
            child: widget.child,
          );
        },
      ),
    );
  }

  void _onHover(bool hovered) {
    setState(() => _isHovered = hovered);
    if (hovered) {
      _controller.forward();
    } else {
      _controller.reverse();
    }
  }
}
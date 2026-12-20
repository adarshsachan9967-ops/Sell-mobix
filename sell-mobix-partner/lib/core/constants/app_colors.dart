import 'package:flutter/material.dart';

const String kAppName = 'Sell Mobix Partner';
const String kRupee = '₹';
const String kBullet = '•';

class AppColors {
  AppColors._();

  static const Color primary = Color(0xFF16A34A); // Brand Green
  static const Color primaryDark = Color(0xFF15803D);
  static const Color primaryLight = Color(0xFFF0FDF4);

  static const Color success = Color(0xFF059669);
  static const Color successLight = Color(0xFFDCFCE7);

  static const Color warning = Color(0xFFD97706);
  static const Color warningLight = Color(0xFFFEF3C7);

  static const Color error = Color(0xFFDC2626);
  static const Color errorLight = Color(0xFFFEE2E2);

  static const Color textPrimary = Color(0xFF0F172A);
  static const Color textSecondary = Color(0xFF64748B);
  static const Color textMuted = Color(0xFF94A3B8);

  static const Color surface = Colors.white;
  static const Color background = Color(0xFFF8FAFC);
  static const Color border = Color(0xFFE2E8F0);
  static const Color divider = Color(0xFFE2E8F0);

  static const Color darkBg = Color(0xFF0B2545);
  static const Color darkCard = Color(0xFF133660);
  static const Color darkCardBorder = Color(0xFF1E4976);

  static const Color accent = Color(0xFF65A30D); // Leaf Green
  static const Color accentCyan = Color(0xFF22C55E);

  static const LinearGradient primaryGradient = LinearGradient(
    colors: [Color(0xFF16A34A), Color(0xFF15803D)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient heroGradient = LinearGradient(
    colors: [Color(0xFF0B2545), Color(0xFF133660)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient successGradient = LinearGradient(
    colors: [Color(0xFF10B981), Color(0xFF059669)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );
}


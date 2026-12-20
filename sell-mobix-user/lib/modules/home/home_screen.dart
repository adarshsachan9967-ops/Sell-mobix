import 'package:flutter/material.dart';
import '../../models/user_order.dart';
import '../../models/user_profile.dart';
import '../repair/repair_workflow_screen.dart';
import 'widgets/action_hub.dart';
import 'widgets/banner_carousel.dart';
import 'widgets/categories_bar.dart';
import 'widgets/how_it_works_section.dart';
import 'widgets/top_deals_showcase.dart';
import 'widgets/trust_scorecard.dart';
import 'widgets/why_sell_mobix_section.dart';

class HomeScreen extends StatelessWidget {
  final List<Map<String, dynamic>> banners;
  final List<Map<String, dynamic>> categories;
  final List<Map<String, dynamic>> refurbishedProducts;
  final List<Map<String, dynamic>> rentalCameras;
  final UserProfile userProfile;
  final Function(UserProfile) onProfileUpdate;
  final Function(UserOrder) onOrderCreated;
  final Function(String catId) onNavigateToSellWithCategory;
  final Function(int index) onNavigateToTab;
  final Future<void> Function()? onRefresh;

  const HomeScreen({
    super.key,
    required this.banners,
    required this.categories,
    required this.refurbishedProducts,
    required this.rentalCameras,
    required this.userProfile,
    required this.onProfileUpdate,
    required this.onOrderCreated,
    required this.onNavigateToSellWithCategory,
    required this.onNavigateToTab,
    this.onRefresh,
  });

  @override
  Widget build(BuildContext context) {
    final sortedCategories = List<Map<String, dynamic>>.from(categories)
      ..sort((a, b) {
        final aIsPhone = (a['id']?.toString() == 'cat-smartphone') ? 0 : 1;
        final bIsPhone = (b['id']?.toString() == 'cat-smartphone') ? 0 : 1;
        return aIsPhone.compareTo(bIsPhone);
      });

    return Container(
      color: const Color(0xFFF8FAFC),
      child: RefreshIndicator(
        color: const Color(0xFF16A34A),
        backgroundColor: Colors.white,
        onRefresh: onRefresh ?? () async {},
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // 1. TOP ROUNDED HERO BANNER (CASHIFY-STYLE CLEAN LIGHT CONTAINER)
              Padding(
                padding: const EdgeInsets.fromLTRB(12, 12, 12, 0),
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(20),
                  child: SellMobixFullWidthBannerCarousel(
                    banners: banners,
                    onBannerTap: onNavigateToSellWithCategory,
                    onBrowseDeals: () => onNavigateToTab(2),
                  ),
                ),
              ),

              const SizedBox(height: 14),

              // 2. WHITE SHEET CONTAINING ALL SECTIONS
              Container(
                width: double.infinity,
                decoration: const BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const SizedBox(height: 16),

                    // ACTION HUB (SELL | BUY | REPAIR)
                    CompactHorizontalActionHub(
                      onTapSell: () => onNavigateToTab(1),
                      onTapBuy: () => onNavigateToTab(2),
                      onTapRepair: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (ctx) => RepairWorkflowScreen(
                              userProfile: userProfile,
                              onOrderCreated: onOrderCreated,
                            ),
                          ),
                        );
                      },
                    ),

                    const SizedBox(height: 22),

                    // TRENDING CATEGORIES (SMARTPHONE #1)
                    EightCategoriesBar(
                      categories: sortedCategories,
                      onCategorySelected: onNavigateToSellWithCategory,
                      onViewAll: () => onNavigateToTab(1),
                    ),

                    const SizedBox(height: 22),

                    // HOT DEALS ON REFURBISHED (2 SIDE-BY-SIDE CARDS)
                    TopDealsShowcase(
                      products: refurbishedProducts,
                      onShopAll: () => onNavigateToTab(2),
                    ),

                    const SizedBox(height: 22),

                    // SELL MOBIX QUALITY & TRUST GUARANTEE
                    const TrustScorecard(),

                    const SizedBox(height: 24),

                    // 3-STEP RECOMMERCE WORKFLOW
                    const HowItWorksSection(),

                    const SizedBox(height: 24),

                    // WHY SELL MOBIX SECTION
                    const WhySellMobixSection(),

                    const SizedBox(height: 36),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

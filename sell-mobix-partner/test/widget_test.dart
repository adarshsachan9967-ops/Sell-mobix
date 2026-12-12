import 'package:flutter_test/flutter_test.dart';
import 'package:sell_mobix_partner_app/app.dart';
import 'package:sell_mobix_partner_app/core/services/api_service.dart';
import 'package:sell_mobix_partner_app/core/services/session_service.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    ApiService.init();
    await SessionService.init();
  });

  testWidgets('SellMobixPartnerApp smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const SellMobixPartnerApp());
    expect(find.byType(SellMobixPartnerApp), findsOneWidget);
  });
}

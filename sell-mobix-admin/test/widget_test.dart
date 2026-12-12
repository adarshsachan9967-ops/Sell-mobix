import 'package:flutter_test/flutter_test.dart';
import 'package:sell_mobix_admin_app/app.dart';

void main() {
  testWidgets('SellMobixAdminApp smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const SellMobixAdminApp());
    expect(find.byType(SellMobixAdminApp), findsOneWidget);
  });
}

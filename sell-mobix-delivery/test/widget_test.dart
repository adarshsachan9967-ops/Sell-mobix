import 'package:flutter_test/flutter_test.dart';
import 'package:sell_mobix_delivery_app/app.dart';

void main() {
  testWidgets('SellMobixDeliveryApp smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const SellMobixDeliveryApp());
    expect(find.byType(SellMobixDeliveryApp), findsOneWidget);
  });
}

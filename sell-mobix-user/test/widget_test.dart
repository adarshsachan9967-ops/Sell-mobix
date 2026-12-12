import 'package:flutter_test/flutter_test.dart';
import 'package:sell_mobix_user/app.dart';

void main() {
  testWidgets('SellMobixUserApp smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const SellMobixUserApp());
    expect(find.byType(SellMobixUserApp), findsOneWidget);
  });
}

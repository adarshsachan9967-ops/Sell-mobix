import 'dart:async';
import 'package:flutter/material.dart';
import 'app.dart';
import 'core/services/session_service.dart';

void main() {
  runZonedGuarded(() async {
    WidgetsFlutterBinding.ensureInitialized();
    await SessionService.init();
    FlutterError.onError = (FlutterErrorDetails details) {
      FlutterError.presentError(details);
      debugPrint('SellMobixUser Error: ${details.exception}');
    };
    runApp(const SellMobixUserApp());
  }, (error, stack) {
    debugPrint('SellMobixUser Uncaught: $error\n$stack');
  });
}

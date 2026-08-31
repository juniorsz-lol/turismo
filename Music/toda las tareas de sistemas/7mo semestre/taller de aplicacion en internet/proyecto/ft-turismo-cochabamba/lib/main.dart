import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'core/network/auth_state.dart';
import 'core/theme/app_theme.dart';
import 'app.dart';

void main() {
  runApp(const TurismoCochabambaApp());
}

class TurismoCochabambaApp extends StatelessWidget {
  const TurismoCochabambaApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthState()),
      ],
      child: MaterialApp.router(
        title: 'Turismo de Cochabamba',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.light(),
        routerConfig: AppRouter.router,
      ),
    );
  }
}

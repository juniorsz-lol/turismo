import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'features/home/presentation/home_screen.dart';
import 'features/destinos/presentation/destinos_screen.dart';
import 'features/paquetes/presentation/paquetes_screen.dart';
import 'features/noticias/presentation/noticias_screen.dart';
import 'features/contacto/presentation/contacto_screen.dart';
import 'features/auth/presentation/login_screen.dart';
import 'features/admin/presentation/admin_shell.dart';
import 'features/detail/presentation/detalle_screen.dart';

class AppRouter {
  static final GoRouter router = GoRouter(
    initialLocation: '/',
    routes: [
      StatefulShellRoute.indexedStack(
        builder: (context, state, navigationShell) =>
            _MainShell(navigationShell: navigationShell),
        branches: [
          StatefulShellBranch(routes: [
            GoRoute(
              path: '/',
              name: 'home',
              builder: (context, state) => const HomeScreen(),
            ),
          ]),
          StatefulShellBranch(routes: [
            GoRoute(
              path: '/destinos',
              name: 'destinos',
              builder: (context, state) => const DestinosScreen(),
            ),
          ]),
          StatefulShellBranch(routes: [
            GoRoute(
              path: '/paquetes',
              name: 'paquetes',
              builder: (context, state) => const PaquetesScreen(),
            ),
          ]),
          StatefulShellBranch(routes: [
            GoRoute(
              path: '/noticias',
              name: 'noticias',
              builder: (context, state) => const NoticiasScreen(),
            ),
          ]),
          StatefulShellBranch(routes: [
            GoRoute(
              path: '/contacto',
              name: 'contacto',
              builder: (context, state) => const ContactoScreen(),
            ),
          ]),
        ],
      ),
      GoRoute(
        path: '/detalle/:slug',
        name: 'detalle',
        builder: (context, state) => DetalleScreen(
          slug: state.pathParameters['slug']!,
        ),
      ),
      GoRoute(
        path: '/login',
        name: 'login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/admin',
        name: 'admin',
        builder: (context, state) => const AdminShell(),
      ),
    ],
  );
}

class _MainShell extends StatefulWidget {
  final StatefulNavigationShell navigationShell;
  const _MainShell({required this.navigationShell});

  @override
  State<_MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<_MainShell> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: widget.navigationShell,
      bottomNavigationBar: NavigationBar(
        selectedIndex: widget.navigationShell.currentIndex,
        onDestinationSelected: (index) {
          widget.navigationShell.goBranch(
            index,
            initialLocation: index == widget.navigationShell.currentIndex,
          );
        },
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.home_outlined),
            selectedIcon: Icon(Icons.home),
            label: 'Inicio',
          ),
          NavigationDestination(
            icon: Icon(Icons.place_outlined),
            selectedIcon: Icon(Icons.place),
            label: 'Destinos',
          ),
          NavigationDestination(
            icon: Icon(Icons.card_travel_outlined),
            selectedIcon: Icon(Icons.card_travel),
            label: 'Paquetes',
          ),
          NavigationDestination(
            icon: Icon(Icons.article_outlined),
            selectedIcon: Icon(Icons.article),
            label: 'Noticias',
          ),
          NavigationDestination(
            icon: Icon(Icons.mail_outline),
            selectedIcon: Icon(Icons.mail),
            label: 'Contacto',
          ),
        ],
      ),
    );
  }
}

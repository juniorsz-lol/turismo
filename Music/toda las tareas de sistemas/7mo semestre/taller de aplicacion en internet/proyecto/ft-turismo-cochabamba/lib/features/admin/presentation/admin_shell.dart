import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../../core/network/auth_state.dart';
import '../../auth/presentation/login_screen.dart';
import 'dashboard_screen.dart';
import 'contenido_screen.dart';
import 'banners_screen.dart';
import 'categorias_screen.dart';
import 'mensajes_screen.dart';
import 'usuarios_screen.dart';
import 'ajustes_screen.dart';

class AdminShell extends StatefulWidget {
  const AdminShell({super.key});

  @override
  State<AdminShell> createState() => _AdminShellState();
}

class _AdminShellState extends State<AdminShell> {
  int _indice = 0;

  Future<bool> _verificarSesion() async {
    final auth = context.read<AuthState>();
    if (!auth.isAuthenticated) {
      final resultado = await Navigator.of(context).push<bool>(
        MaterialPageRoute(builder: (_) => const LoginScreen()),
      );
      return resultado == true;
    }
    return true;
  }

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      await _verificarSesion();
      if (mounted) setState(() {});
    });
  }

  final _paginas = [
    const AdminDashboardScreen(),
    const AdminContenidoScreen(),
    const AdminBannersScreen(),
    const AdminCategoriasScreen(),
    const AdminMensajesScreen(),
    const AdminUsuariosScreen(),
    const AdminAjustesScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthState>();
    if (!auth.isAuthenticated) {
      return Scaffold(
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text('Debes iniciar sesión para acceder al panel.'),
              const SizedBox(height: 16),
              ElevatedButton(
                onPressed: () async {
                  await Navigator.of(context).push<bool>(
                    MaterialPageRoute(builder: (_) => const LoginScreen()),
                  );
                  setState(() {});
                },
                child: const Text('Iniciar sesión'),
              ),
            ],
          ),
        ),
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: const Text('Panel de Administración'),
        actions: [
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: () async {
              await context.read<AuthState>().logout();
              if (mounted) Navigator.of(context).pop();
            },
          ),
        ],
      ),
      drawer: _buildDrawer(auth),
      body: _paginas[_indice],
    );
  }

  Widget _buildDrawer(AuthState auth) {
    return Drawer(
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          DrawerHeader(
            decoration: BoxDecoration(
              color: Theme.of(context).colorScheme.primary,
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                const Text(
                  'Turismo de Cochabamba',
                  style: TextStyle(color: Colors.white, fontSize: 20),
                ),
                const SizedBox(height: 8),
                Text(
                  '${auth.usuario?.nombre ?? ''} (${auth.usuario?.rol ?? ''})',
                  style: const TextStyle(color: Colors.white70),
                ),
              ],
            ),
          ),
          _itemDrawer(Icons.dashboard, 'Dashboard', 0),
          _itemDrawer(Icons.content_paste, 'Contenidos', 1),
          _itemDrawer(Icons.view_carousel, 'Banners', 2),
          _itemDrawer(Icons.category, 'Categorías', 3),
          _itemDrawer(Icons.mail, 'Mensajes', 4),
          if (auth.isAdmin()) _itemDrawer(Icons.group, 'Usuarios', 5),
          _itemDrawer(Icons.settings, 'Ajustes', 6),
        ],
      ),
    );
  }

  Widget _itemDrawer(IconData icono, String texto, int indice) {
    return ListTile(
      leading: Icon(icono),
      title: Text(texto),
      selected: _indice == indice,
      selectedTileColor: Theme.of(context).colorScheme.primaryContainer,
      onTap: () {
        setState(() => _indice = indice);
        Navigator.of(context).pop();
      },
    );
  }
}


import 'package:flutter/material.dart';
import '../data/admin_api.dart';

class AdminDashboardScreen extends StatefulWidget {
  const AdminDashboardScreen({super.key});

  @override
  State<AdminDashboardScreen> createState() => _AdminDashboardScreenState();
}

class _AdminDashboardScreenState extends State<AdminDashboardScreen> {
  final AdminApi _api = AdminApi();
  Map<String, dynamic>? _datos;
  bool _cargando = true;

  @override
  void initState() {
    super.initState();
    _cargar();
  }

  Future<void> _cargar() async {
    setState(() => _cargando = true);
    try {
      final datos = await _api.getDashboard();
      setState(() {
        _datos = datos;
        _cargando = false;
      });
    } catch (_) {
      setState(() => _cargando = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_cargando) {
      return const Center(child: CircularProgressIndicator());
    }

    final resumen = _datos?['resumen'] as Map<String, dynamic>? ?? {};

    return RefreshIndicator(
      onRefresh: _cargar,
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const Text(
            'Resumen general',
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 16),
          _cardEstadistica(
            icono: Icons.content_paste,
            titulo: 'Contenidos',
            valor: '${resumen['totalContenidos'] ?? 0}',
          ),
          _cardEstadistica(
            icono: Icons.place,
            titulo: 'Destinos',
            valor: '${resumen['destinos'] ?? 0}',
          ),
          _cardEstadistica(
            icono: Icons.card_travel,
            titulo: 'Paquetes',
            valor: '${resumen['paquetes'] ?? 0}',
          ),
          _cardEstadistica(
            icono: Icons.hotel,
            titulo: 'Alojamientos',
            valor: '${resumen['alojamientos'] ?? 0}',
          ),
          _cardEstadistica(
            icono: Icons.restaurant,
            titulo: 'Restaurantes',
            valor: '${resumen['restaurantes'] ?? 0}',
          ),
          _cardEstadistica(
            icono: Icons.tour,
            titulo: 'Operadores',
            valor: '${resumen['operadores'] ?? 0}',
          ),
          _cardEstadistica(
            icono: Icons.article,
            titulo: 'Noticias',
            valor: '${resumen['noticias'] ?? 0}',
          ),
          _cardEstadistica(
            icono: Icons.mail,
            titulo: 'Mensajes no leídos',
            valor: '${resumen['mensajesNoLeidos'] ?? 0}',
          ),
          _cardEstadistica(
            icono: Icons.group,
            titulo: 'Usuarios',
            valor: '${resumen['usuarios'] ?? 0}',
          ),
        ],
      ),
    );
  }

  Widget _cardEstadistica({
    required IconData icono,
    required String titulo,
    required String valor,
  }) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: Theme.of(context).colorScheme.primaryContainer,
          child: Icon(icono),
        ),
        title: Text(titulo),
        trailing: Text(
          valor,
          style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
        ),
      ),
    );
  }
}

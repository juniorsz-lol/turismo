import 'package:flutter/material.dart';
import '../../../core/models/contenido.dart';
import '../../../core/network/turismo_api.dart';
import '../../../shared/widgets/contenido_card.dart';
import '../../../shared/widgets/empty_view.dart';
import '../../../shared/widgets/loading_view.dart';

class DestinosScreen extends StatefulWidget {
  const DestinosScreen({super.key});

  @override
  State<DestinosScreen> createState() => _DestinosScreenState();
}

class _DestinosScreenState extends State<DestinosScreen> {
  final TurismoApi _api = TurismoApi();
  bool _cargando = true;
  String? _error;
  List<Contenido> _destinos = [];

  @override
  void initState() {
    super.initState();
    _cargar();
  }

  Future<void> _cargar() async {
    setState(() {
      _cargando = true;
      _error = null;
    });
    try {
      final resultado =
          await _api.getContenidosPublicos(tipo: 'destino', limite: 50);
      setState(() {
        _destinos = resultado.datos;
        _cargando = false;
      });
    } catch (e) {
      setState(() {
        _error = e.toString();
        _cargando = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Destinos')),
      body: RefreshIndicator(
        onRefresh: _cargar,
        child: _buildBody(),
      ),
    );
  }

  Widget _buildBody() {
    if (_cargando) return const LoadingView();
    if (_error != null) return EmptyView(message: _error!);

    if (_destinos.isEmpty) {
      return const EmptyView(message: 'No hay destinos publicados aún.');
    }

    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        childAspectRatio: 0.72,
        crossAxisSpacing: 12,
        mainAxisSpacing: 12,
      ),
      itemCount: _destinos.length,
      itemBuilder: (context, index) => ContenidoCard(contenido: _destinos[index]),
    );
  }
}


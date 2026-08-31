import 'package:flutter/material.dart';
import '../../../core/models/contenido.dart';
import '../../../core/network/turismo_api.dart';
import '../../../shared/widgets/contenido_card.dart';
import '../../../shared/widgets/empty_view.dart';
import '../../../shared/widgets/loading_view.dart';

class PaquetesScreen extends StatefulWidget {
  const PaquetesScreen({super.key});

  @override
  State<PaquetesScreen> createState() => _PaquetesScreenState();
}

class _PaquetesScreenState extends State<PaquetesScreen> {
  final TurismoApi _api = TurismoApi();
  bool _cargando = true;
  String? _error;
  List<Contenido> _paquetes = [];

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
          await _api.getContenidosPublicos(tipo: 'paquete', limite: 50);
      setState(() {
        _paquetes = resultado.datos;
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
      appBar: AppBar(title: const Text('Paquetes Turísticos')),
      body: RefreshIndicator(
        onRefresh: _cargar,
        child: _buildBody(),
      ),
    );
  }

  Widget _buildBody() {
    if (_cargando) return const LoadingView();
    if (_error != null) return EmptyView(message: _error!);

    if (_paquetes.isEmpty) {
      return const EmptyView(message: 'No hay paquetes publicados aún.');
    }

    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: _paquetes.length,
      itemBuilder: (context, index) {
        final p = _paquetes[index];
        return Card(
          clipBehavior: Clip.antiAlias,
          child: InkWell(
            onTap: () {},
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                SizedBox(
                  width: 120,
                  height: 100,
                  child: AppNetworkImageLocal(url: p.imagenPortada),
                ),
                Expanded(
                  child: Padding(
                    padding: const EdgeInsets.all(12),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          p.titulo,
                          style: const TextStyle(
                            fontWeight: FontWeight.bold,
                            fontSize: 16,
                          ),
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                        ),
                        if (p.precio != null) ...[
                          const SizedBox(height: 6),
                          Text(
                            '\$${p.precio!.toStringAsFixed(2)}',
                            style: const TextStyle(
                              color: Colors.green,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ],
                        if (p.duracion != null) ...[
                          const SizedBox(height: 4),
                          Row(
                            children: [
                              const Icon(Icons.schedule, size: 14),
                              const SizedBox(width: 4),
                              Text(p.duracion!,
                                  style: const TextStyle(fontSize: 12)),
                            ],
                          ),
                        ],
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class AppNetworkImageLocal extends StatelessWidget {
  final String? url;
  const AppNetworkImageLocal({super.key, this.url});

  @override
  Widget build(BuildContext context) {
    final fullUrl = (url == null || url!.isEmpty)
        ? null
        : url!.startsWith('http')
            ? url
            : 'http://localhost:3000$url';
    return fullUrl == null
        ? Container(
            color: Colors.grey.shade200,
            child: const Icon(Icons.image_not_supported_outlined),
          )
        : Image.network(fullUrl, fit: BoxFit.cover);
  }
}


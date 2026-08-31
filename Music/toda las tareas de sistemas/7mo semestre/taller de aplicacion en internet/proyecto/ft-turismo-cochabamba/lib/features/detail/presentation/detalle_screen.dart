import 'package:flutter/material.dart';
import 'package:flutter_html/flutter_html.dart';
import '../../../core/models/contenido.dart';
import '../../../core/network/turismo_api.dart';
import '../../../shared/widgets/app_network_image.dart';
import '../../../shared/widgets/empty_view.dart';
import '../../../shared/widgets/loading_view.dart';

class DetalleScreen extends StatefulWidget {
  final String slug;
  const DetalleScreen({super.key, required this.slug});

  @override
  State<DetalleScreen> createState() => _DetalleScreenState();
}

class _DetalleScreenState extends State<DetalleScreen> {
  final TurismoApi _api = TurismoApi();
  bool _cargando = true;
  Contenido? _contenido;

  @override
  void initState() {
    super.initState();
    _cargar();
  }

  Future<void> _cargar() async {
    setState(() => _cargando = true);
    final contenido = await _api.getContenidoPorSlug(widget.slug);
    setState(() {
      _contenido = contenido;
      _cargando = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Detalle')),
      body: _buildBody(),
    );
  }

  Widget _buildBody() {
    if (_cargando) return const LoadingView();
    final c = _contenido;
    if (c == null) {
      return const EmptyView(message: 'No se encontró el contenido.');
    }

    return SingleChildScrollView(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            height: 220,
            width: double.infinity,
            child: AppNetworkImage(url: c.imagenPortada),
          ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  c.titulo,
                  style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
                ),
                if (c.estado == 'PUBLICADO' || true) ...[
                  if (c.resumen != null && c.resumen!.isNotEmpty) ...[
                    const SizedBox(height: 12),
                    Text(
                      c.resumen!,
                      style: const TextStyle(fontSize: 16, fontStyle: FontStyle.italic),
                    ),
                  ],
                ],
                if (c.precio != null || c.duracion != null) ...[
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      if (c.precio != null)
                        Text(
                          '\$${c.precio!.toStringAsFixed(2)}',
                          style: const TextStyle(
                            fontSize: 22,
                            fontWeight: FontWeight.bold,
                            color: Colors.green,
                          ),
                        ),
                      const SizedBox(width: 12),
                      if (c.duracion != null)
                        Chip(
                          avatar: const Icon(Icons.schedule, size: 16),
                          label: Text(c.duracion!),
                        ),
                    ],
                  ),
                ],
                const SizedBox(height: 20),
                if (c.descripcion != null && c.descripcion!.isNotEmpty)
                  Html(data: c.descripcion!),
                if (c.itinerario != null && c.itinerario!.isNotEmpty) ...[
                  const SizedBox(height: 20),
                  const Text(
                    'Itinerario',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 8),
                  Html(data: c.itinerario!),
                ],
                if (c.serviciosIncluidos != null &&
                    c.serviciosIncluidos!.isNotEmpty) ...[
                  const SizedBox(height: 20),
                  const Text(
                    'Servicios incluidos',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 8),
                  Html(data: c.serviciosIncluidos!),
                ],
                if (c.etiquetas.isNotEmpty) ...[
                  const SizedBox(height: 20),
                  Wrap(
                    spacing: 8,
                    children: c.etiquetas
                        .map((e) => Chip(
                              label: Text(e),
                              backgroundColor:
                                  Theme.of(context).colorScheme.primaryContainer,
                            ))
                        .toList(),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }
}


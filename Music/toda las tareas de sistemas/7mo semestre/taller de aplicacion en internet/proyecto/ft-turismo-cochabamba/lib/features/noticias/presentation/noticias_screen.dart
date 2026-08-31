import 'package:flutter/material.dart';
import '../../../core/models/contenido.dart';
import '../../../core/network/turismo_api.dart';
import '../../../shared/widgets/empty_view.dart';
import '../../../shared/widgets/loading_view.dart';

class NoticiasScreen extends StatefulWidget {
  const NoticiasScreen({super.key});

  @override
  State<NoticiasScreen> createState() => _NoticiasScreenState();
}

class _NoticiasScreenState extends State<NoticiasScreen> {
  final TurismoApi _api = TurismoApi();
  bool _cargando = true;
  String? _error;
  List<Contenido> _noticias = [];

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
          await _api.getContenidosPublicos(tipo: 'noticia', limite: 50);
      setState(() {
        _noticias = resultado.datos;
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
      appBar: AppBar(title: const Text('Noticias')),
      body: RefreshIndicator(
        onRefresh: _cargar,
        child: _buildBody(),
      ),
    );
  }

  Widget _buildBody() {
    if (_cargando) return const LoadingView();
    if (_error != null) return EmptyView(message: _error!);

    if (_noticias.isEmpty) {
      return const EmptyView(message: 'No hay noticias publicadas aún.');
    }

    return ListView.separated(
      padding: const EdgeInsets.all(16),
      itemCount: _noticias.length,
      separatorBuilder: (_, __) => const SizedBox(height: 12),
      itemBuilder: (context, index) {
        final n = _noticias[index];
        return Card(
          clipBehavior: Clip.antiAlias,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(
                height: 160,
                width: double.infinity,
                child: Image.network(
                  (n.imagenPortada == null || n.imagenPortada!.isEmpty)
                      ? ''
                      : (n.imagenPortada!.startsWith('http')
                          ? n.imagenPortada!
                          : 'http://localhost:3000${n.imagenPortada}'),
                  fit: BoxFit.cover,
                  errorBuilder: (_, __, ___) => Container(
                    color: Colors.grey.shade200,
                    child: const Icon(Icons.image_not_supported_outlined),
                  ),
                ),
              ),
              Padding(
                padding: const EdgeInsets.all(12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      n.titulo,
                      style: const TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 16,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      n.resumen ?? '',
                      style: TextStyle(color: Colors.grey.shade600),
                    ),
                  ],
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}


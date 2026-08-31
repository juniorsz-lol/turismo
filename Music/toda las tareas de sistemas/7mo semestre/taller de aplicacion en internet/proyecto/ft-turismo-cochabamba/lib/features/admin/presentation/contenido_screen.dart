import 'package:flutter/material.dart';
import '../../../core/models/contenido.dart';
import '../../../core/models/usuario.dart';
import '../data/admin_api.dart';

class AdminContenidoScreen extends StatefulWidget {
  const AdminContenidoScreen({super.key});

  @override
  State<AdminContenidoScreen> createState() => _AdminContenidoScreenState();
}

class _AdminContenidoScreenState extends State<AdminContenidoScreen> {
  final AdminApi _api = AdminApi();
  List<Contenido> _contenidos = [];
  List<Categoria> _categorias = [];
  bool _cargando = true;
  String _tipo = 'destino';

  final Map<String, String> _tiposLabel = {
    'destino': 'Destinos',
    'paquete': 'Paquetes',
    'alojamiento': 'Alojamientos',
    'restaurante': 'Restaurantes',
    'operador': 'Operadores',
    'noticia': 'Noticias',
  };

  @override
  void initState() {
    super.initState();
    _cargar();
  }

  Future<void> _cargar() async {
    setState(() => _cargando = true);
    try {
      final result = await _api.listarContenidos(tipo: _tipo, limite: 100);
      final categorias = await _api.listarCategorias();
      setState(() {
        _contenidos = result.datos;
        _categorias = categorias;
        _cargando = false;
      });
    } catch (_) {
      setState(() => _cargando = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.all(12),
          child: DropdownButtonFormField<String>(
            value: _tipo,
            decoration: const InputDecoration(labelText: 'Tipo de contenido'),
            items: _tiposLabel.entries
                .map((e) =>
                    DropdownMenuItem(value: e.key, child: Text(e.value)))
                .toList(),
            onChanged: (v) {
              setState(() => _tipo = v ?? 'destino');
              _cargar();
            },
          ),
        ),
        Expanded(
          child: _cargando
              ? const Center(child: CircularProgressIndicator())
              : _contenidos.isEmpty
                  ? const Center(child: Text('No hay contenidos.'))
                  : ListView.builder(
                      itemCount: _contenidos.length,
                      itemBuilder: (context, index) {
                        final c = _contenidos[index];
                        return ListTile(
                          leading: const Icon(Icons.article),
                          title: Text(c.titulo,
                              maxLines: 1, overflow: TextOverflow.ellipsis),
                          subtitle: Text(c.estado,
                              style: TextStyle(
                                color: c.estado == 'PUBLICADO'
                                    ? Colors.green
                                    : c.estado == 'BORRADOR'
                                        ? Colors.orange
                                        : Colors.grey,
                              )),
                          trailing: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              IconButton(
                                icon: const Icon(Icons.edit),
                                onPressed: () => _editar(c),
                              ),
                              IconButton(
                                icon: const Icon(Icons.delete,
                                    color: Colors.red),
                                onPressed: () => _eliminar(c),
                              ),
                            ],
                          ),
                        );
                      },
                    ),
        ),
      ],
    );
  }

  Future<void> _editar(Contenido contenido) async {
    await _mostrarFormulario(contenido: contenido);
  }

  Future<void> _eliminar(Contenido contenido) async {
    final confirmar = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Eliminar contenido'),
        content: Text('¿Eliminar "${contenido.titulo}"?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Cancelar'),
          ),
          TextButton(
            onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Eliminar'),
          ),
        ],
      ),
    );
    if (confirmar == true) {
      await _api.eliminarContenido(contenido.id);
      _cargar();
    }
  }

  Future<void> _mostrarFormulario({Contenido? contenido}) async {
    final controllers = {
      'titulo': TextEditingController(text: contenido?.titulo ?? ''),
      'resumen': TextEditingController(text: contenido?.resumen ?? ''),
      'descripcion':
          TextEditingController(text: contenido?.descripcion ?? ''),
      'precio': TextEditingController(
          text: contenido?.precio?.toString() ?? ''),
      'duracion': TextEditingController(text: contenido?.duracion ?? ''),
      'itinerario': TextEditingController(text: contenido?.itinerario ?? ''),
    };

    String? categoriaSeleccionada = contenido?.categoriaId;
    String estadoSeleccionado = contenido?.estado ?? 'BORRADOR';

    final formKey = GlobalKey<FormState>();

    await showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => Padding(
        padding: EdgeInsets.only(
          bottom: MediaQuery.of(ctx).viewInsets.bottom,
          left: 16,
          right: 16,
          top: 16,
        ),
        child: SingleChildScrollView(
          child: Form(
            key: formKey,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  contenido == null ? 'Crear contenido' : 'Editar contenido',
                  style: const TextStyle(
                      fontSize: 18, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 16),
                TextFormField(
                  controller: controllers['titulo'],
                  decoration: const InputDecoration(labelText: 'Título'),
                  validator: (v) =>
                      (v == null || v.isEmpty) ? 'Requerido' : null,
                ),
                const SizedBox(height: 12),
                TextFormField(
                  controller: controllers['resumen'],
                  decoration: const InputDecoration(labelText: 'Resumen'),
                  maxLines: 2,
                ),
                const SizedBox(height: 12),
                TextFormField(
                  controller: controllers['descripcion'],
                  decoration:
                      const InputDecoration(labelText: 'Descripción'),
                  maxLines: 4,
                ),
                if (_tipo == 'paquete') ...[
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: controllers['precio'],
                    decoration:
                        const InputDecoration(labelText: 'Precio (Bs)'),
                    keyboardType: TextInputType.number,
                  ),
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: controllers['duracion'],
                    decoration:
                        const InputDecoration(labelText: 'Duración'),
                  ),
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: controllers['itinerario'],
                    decoration:
                        const InputDecoration(labelText: 'Itinerario'),
                    maxLines: 3,
                  ),
                ],
                const SizedBox(height: 12),
                DropdownButtonFormField<String?>(
                  value: categoriaSeleccionada,
                  decoration:
                      const InputDecoration(labelText: 'Categoría'),
                  items: [
                    const DropdownMenuItem<String?>(
                        value: null, child: Text('Sin categoría')),
                    ..._categorias
                        .map((c) => DropdownMenuItem<String?>(
                            value: c.id, child: Text(c.nombre))),
                  ],
                  onChanged: (v) => categoriaSeleccionada = v,
                ),
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  value: estadoSeleccionado,
                  decoration: const InputDecoration(labelText: 'Estado'),
                  items: ['BORRADOR', 'OCULTO', 'PUBLICADO']
                      .map((e) =>
                          DropdownMenuItem(value: e, child: Text(e)))
                      .toList(),
                  onChanged: (v) => estadoSeleccionado = v ?? 'BORRADOR',
                ),
                const SizedBox(height: 20),
                ElevatedButton(
                  onPressed: () async {
                    if (!formKey.currentState!.validate()) return;
                    final datos = {
                      'tipo': _tipo,
                      'titulo': controllers['titulo']!.text,
                      'resumen': controllers['resumen']!.text,
                      'descripcion': controllers['descripcion']!.text,
                      'estado': estadoSeleccionado,
                      if (categoriaSeleccionada != null)
                        'categoriaId': categoriaSeleccionada,
                      if (controllers['precio']!.text.isNotEmpty)
                        'precio':
                            double.tryParse(controllers['precio']!.text),
                      if (controllers['duracion']!.text.isNotEmpty)
                        'duracion': controllers['duracion']!.text,
                      if (controllers['itinerario']!.text.isNotEmpty)
                        'itinerario': controllers['itinerario']!.text,
                    };
                    try {
                      if (contenido == null) {
                        await _api.crearContenido(datos);
                      } else {
                        await _api.actualizarContenido(contenido.id, datos);
                      }
                      if (ctx.mounted) Navigator.pop(ctx);
                      _cargar();
                    } catch (e) {
                      if (ctx.mounted) {
                        ScaffoldMessenger.of(ctx).showSnackBar(
                          SnackBar(
                              content: Text('Error: $e'),
                              backgroundColor: Colors.red),
                        );
                      }
                    }
                  },
                  child: const Text('Guardar'),
                ),
                const SizedBox(height: 16),
              ],
            ),
          ),
        ),
      ),
    );
  }
}


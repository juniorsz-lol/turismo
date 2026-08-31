import 'package:flutter/material.dart';
import '../data/admin_api.dart';

class AdminBannersScreen extends StatefulWidget {
  const AdminBannersScreen({super.key});

  @override
  State<AdminBannersScreen> createState() => _AdminBannersScreenState();
}

class _AdminBannersScreenState extends State<AdminBannersScreen> {
  final AdminApi _api = AdminApi();
  List<dynamic> _banners = [];
  bool _cargando = true;

  @override
  void initState() {
    super.initState();
    _cargar();
  }

  Future<void> _cargar() async {
    setState(() => _cargando = true);
    try {
      final banners = await _api.listarBanners();
      setState(() {
        _banners = banners;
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
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text('Banners',
                  style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              FloatingActionButton.extended(
                onPressed: _crear,
                heroTag: 'bannerAdd',
                label: const Text('Nuevo'),
                icon: const Icon(Icons.add),
              ),
            ],
          ),
        ),
        Expanded(
          child: _cargando
              ? const Center(child: CircularProgressIndicator())
              : _banners.isEmpty
                  ? const Center(child: Text('No hay banners.'))
                  : ListView.builder(
                      itemCount: _banners.length,
                      itemBuilder: (context, index) {
                        final b = _banners[index];
                        return ListTile(
                          leading: Icon(
                            b['activo'] == true
                                ? Icons.visibility
                                : Icons.visibility_off,
                            color: b['activo'] == true
                                ? Colors.green
                                : Colors.grey,
                          ),
                          title: Text(b['titulo'] ?? ''),
                          subtitle: Text(b['subtitulo'] ?? ''),
                          trailing: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              IconButton(
                                icon: const Icon(Icons.edit),
                                onPressed: () => _editar(b),
                              ),
                              IconButton(
                                icon: const Icon(Icons.delete,
                                    color: Colors.red),
                                onPressed: () =>
                                    _eliminar(b['id']?.toString() ?? ''),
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

  Future<void> _crear() => _mostrarFormulario();

  Future<void> _editar(Map<String, dynamic> banner) =>
      _mostrarFormulario(banner: banner);

  Future<void> _eliminar(String id) async {
    if (id.isEmpty) return;
    await _api.eliminarBanner(id);
    _cargar();
  }

  Future<void> _mostrarFormulario({Map<String, dynamic>? banner}) async {
    final titulo = TextEditingController(text: banner?['titulo'] ?? '');
    final subtitulo = TextEditingController(text: banner?['subtitulo'] ?? '');
    final imagen = TextEditingController(text: banner?['imagen'] ?? '');
    final enlace = TextEditingController(text: banner?['enlace'] ?? '');
    final textoBoton = TextEditingController(text: banner?['textoBoton'] ?? '');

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
              children: [
                TextFormField(
                  controller: titulo,
                  decoration: const InputDecoration(labelText: 'Título'),
                  validator: (v) =>
                      (v == null || v.isEmpty) ? 'Requerido' : null,
                ),
                const SizedBox(height: 12),
                TextFormField(
                  controller: subtitulo,
                  decoration:
                      const InputDecoration(labelText: 'Subtítulo'),
                ),
                const SizedBox(height: 12),
                TextFormField(
                  controller: imagen,
                  decoration:
                      const InputDecoration(labelText: 'URL de imagen'),
                ),
                const SizedBox(height: 12),
                TextFormField(
                  controller: enlace,
                  decoration: const InputDecoration(labelText: 'Enlace'),
                ),
                const SizedBox(height: 12),
                TextFormField(
                  controller: textoBoton,
                  decoration:
                      const InputDecoration(labelText: 'Texto del botón'),
                ),
                const SizedBox(height: 20),
                ElevatedButton(
                  onPressed: () async {
                    if (!formKey.currentState!.validate()) return;
                    final datos = {
                      'titulo': titulo.text,
                      'subtitulo': subtitulo.text,
                      'imagen': imagen.text,
                      'enlace': enlace.text,
                      'textoBoton': textoBoton.text,
                    };
                    try {
                      if (banner == null) {
                        await _api.crearBanner(datos);
                      } else {
                        await _api.actualizarBanner(
                            banner['id']?.toString() ?? '', datos);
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

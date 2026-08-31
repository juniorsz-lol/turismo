import 'package:flutter/material.dart';
import '../../../core/models/usuario.dart';
import '../data/admin_api.dart';

class AdminCategoriasScreen extends StatefulWidget {
  const AdminCategoriasScreen({super.key});

  @override
  State<AdminCategoriasScreen> createState() => _AdminCategoriasScreenState();
}

class _AdminCategoriasScreenState extends State<AdminCategoriasScreen> {
  final AdminApi _api = AdminApi();
  List<Categoria> _categorias = [];
  bool _cargando = true;

  @override
  void initState() {
    super.initState();
    _cargar();
  }

  Future<void> _cargar() async {
    setState(() => _cargando = true);
    try {
      final categorias = await _api.listarCategorias();
      setState(() {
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
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text('Categorías',
                  style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              FloatingActionButton.extended(
                onPressed: _crear,
                heroTag: 'categoriaAdd',
                label: const Text('Nueva'),
                icon: const Icon(Icons.add),
              ),
            ],
          ),
        ),
        Expanded(
          child: _cargando
              ? const Center(child: CircularProgressIndicator())
              : _categorias.isEmpty
                  ? const Center(child: Text('No hay categorías.'))
                  : ListView.builder(
                      itemCount: _categorias.length,
                      itemBuilder: (context, index) {
                        final c = _categorias[index];
                        return ListTile(
                          leading: const Icon(Icons.category),
                          title: Text(c.nombre),
                          subtitle: Text(c.slug),
                        );
                      },
                    ),
        ),
      ],
    );
  }

  Future<void> _crear() async {
    final nombre = TextEditingController();
    final formKey = GlobalKey<FormState>();

    await showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Nueva categoría'),
        content: Form(
          key: formKey,
          child: TextFormField(
            controller: nombre,
            decoration: const InputDecoration(labelText: 'Nombre'),
            validator: (v) => (v == null || v.isEmpty) ? 'Requerido' : null,
          ),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx), child: const Text('Cancelar')),
          ElevatedButton(
            onPressed: () async {
              if (!formKey.currentState!.validate()) return;
              await _api.crearCategoria({'nombre': nombre.text});
              if (ctx.mounted) Navigator.pop(ctx);
              _cargar();
            },
            child: const Text('Guardar'),
          ),
        ],
      ),
    );
  }
}


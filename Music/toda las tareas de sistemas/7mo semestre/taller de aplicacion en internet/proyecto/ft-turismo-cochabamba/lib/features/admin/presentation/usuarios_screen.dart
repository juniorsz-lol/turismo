import 'package:flutter/material.dart';
import '../data/admin_api.dart';

class AdminUsuariosScreen extends StatefulWidget {
  const AdminUsuariosScreen({super.key});

  @override
  State<AdminUsuariosScreen> createState() => _AdminUsuariosScreenState();
}

class _AdminUsuariosScreenState extends State<AdminUsuariosScreen> {
  final AdminApi _api = AdminApi();
  List<dynamic> _usuarios = [];
  bool _cargando = true;

  @override
  void initState() {
    super.initState();
    _cargar();
  }

  Future<void> _cargar() async {
    setState(() => _cargando = true);
    try {
      final usuarios = await _api.listarUsuarios();
      setState(() {
        _usuarios = usuarios;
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
              const Text('Usuarios',
                  style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              FloatingActionButton.extended(
                onPressed: _crear,
                heroTag: 'usuarioAdd',
                label: const Text('Nuevo'),
                icon: const Icon(Icons.add),
              ),
            ],
          ),
        ),
        Expanded(
          child: _cargando
              ? const Center(child: CircularProgressIndicator())
              : _usuarios.isEmpty
                  ? const Center(child: Text('No hay usuarios.'))
                  : ListView.builder(
                      itemCount: _usuarios.length,
                      itemBuilder: (context, index) {
                        final u = _usuarios[index];
                        return ListTile(
                          leading: CircleAvatar(
                            child: Text(
                                (u['nombre'] ?? '?').toString()[0].toUpperCase()),
                          ),
                          title: Text(u['nombre'] ?? ''),
                          subtitle: Text(u['email'] ?? ''),
                          trailing: Chip(label: Text(u['rol'] ?? '')),
                        );
                      },
                    ),
        ),
      ],
    );
  }

  Future<void> _crear() async {
    final nombre = TextEditingController();
    final email = TextEditingController();
    final contrasena = TextEditingController();
    final formKey = GlobalKey<FormState>();

    await showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Nuevo usuario'),
        content: Form(
          key: formKey,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextFormField(
                controller: nombre,
                decoration: const InputDecoration(labelText: 'Nombre'),
                validator: (v) =>
                    (v == null || v.isEmpty) ? 'Requerido' : null,
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: email,
                decoration: const InputDecoration(labelText: 'Email'),
                validator: (v) =>
                    (v == null || v.isEmpty) ? 'Requerido' : null,
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: contrasena,
                obscureText: true,
                decoration:
                    const InputDecoration(labelText: 'Contraseña'),
                validator: (v) => (v == null || v.length < 8)
                    ? 'Mínimo 8 caracteres'
                    : null,
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx),
              child: const Text('Cancelar')),
          ElevatedButton(
            onPressed: () async {
              if (!formKey.currentState!.validate()) return;
              await _api.crearUsuario({
                'nombre': nombre.text,
                'email': email.text,
                'contrasena': contrasena.text,
                'rol': 'EDITOR',
              });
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

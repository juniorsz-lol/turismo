import 'package:flutter/material.dart';
import '../data/admin_api.dart';

class AdminMensajesScreen extends StatefulWidget {
  const AdminMensajesScreen({super.key});

  @override
  State<AdminMensajesScreen> createState() => _AdminMensajesScreenState();
}

class _AdminMensajesScreenState extends State<AdminMensajesScreen> {
  final AdminApi _api = AdminApi();
  List<dynamic> _mensajes = [];
  bool _cargando = true;

  @override
  void initState() {
    super.initState();
    _cargar();
  }

  Future<void> _cargar() async {
    setState(() => _cargando = true);
    try {
      final mensajes = await _api.listarMensajes();
      setState(() {
        _mensajes = mensajes;
        _cargando = false;
      });
    } catch (_) {
      setState(() => _cargando = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return _cargando
        ? const Center(child: CircularProgressIndicator())
        : _mensajes.isEmpty
            ? const Center(child: Text('No hay mensajes.'))
            : RefreshIndicator(
                onRefresh: _cargar,
                child: ListView.builder(
                  itemCount: _mensajes.length,
                  itemBuilder: (context, index) {
                    final m = _mensajes[index];
                    final leido = m['leido'] == true;
                    return Card(
                      child: ListTile(
                        leading: CircleAvatar(
                          child: Icon(leido
                              ? Icons.mail
                              : Icons.mark_email_unread),
                        ),
                        title: Text(m['nombre'] ?? ''),
                        subtitle: Text(
                          '${m['asunto'] ?? ''}\n${m['email'] ?? ''}',
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                        ),
                        onTap: () => _verMensaje(m),
                      ),
                    );
                  },
                ),
              );
  }

  Future<void> _verMensaje(Map<String, dynamic> m) async {
    final id = m['id']?.toString() ?? '';
    final detalles = await _api.obtenerMensaje(id);
    final respuesta = TextEditingController();
    final formKey = GlobalKey<FormState>();

    await showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(m['asunto'] ?? 'Mensaje'),
        content: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Text('De: ${m['nombre'] ?? ''} (${m['email'] ?? ''})'),
              const SizedBox(height: 8),
              const Divider(),
              Text(m['mensaje'] ?? ''),
              const SizedBox(height: 16),
              Form(
                key: formKey,
                child: TextFormField(
                  controller: respuesta,
                  maxLines: 3,
                  decoration:
                      const InputDecoration(labelText: 'Responder'),
                ),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx),
              child: const Text('Cerrar')),
          ElevatedButton(
            onPressed: () async {
              if (respuesta.text.trim().isEmpty) return;
              await _api.responderMensaje(
                  id, {'contenido': respuesta.text.trim()});
              if (ctx.mounted) Navigator.pop(ctx);
              _cargar();
            },
            child: const Text('Enviar respuesta'),
          ),
        ],
      ),
    );
  }
}

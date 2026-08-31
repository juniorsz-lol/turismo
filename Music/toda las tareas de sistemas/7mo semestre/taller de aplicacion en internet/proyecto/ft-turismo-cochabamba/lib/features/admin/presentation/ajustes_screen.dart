import 'package:flutter/material.dart';
import '../data/admin_api.dart';

class AdminAjustesScreen extends StatefulWidget {
  const AdminAjustesScreen({super.key});

  @override
  State<AdminAjustesScreen> createState() => _AdminAjustesScreenState();
}

class _AdminAjustesScreenState extends State<AdminAjustesScreen> {
  final AdminApi _api = AdminApi();
  bool _cargando = true;
  final Map<String, TextEditingController> _campos = {};
  bool _guardando = false;

  final List<String> _claves = [
    'nombreSitio',
    'descripcion',
    'telefono',
    'celular',
    'email',
    'direccion',
    'whatsapp',
    'horarioAtencion',
    'facebook',
    'instagram',
    'youtube',
    'tiktok',
    'googleMaps',
    'seoTitulo',
    'seoDescripcion',
  ];

  @override
  void initState() {
    super.initState();
    _cargar();
  }

  Future<void> _cargar() async {
    setState(() => _cargando = true);
    try {
      final config = await _api.getConfiguracionAdmin();
      _claves.forEach((clave) {
        _campos[clave] ??= TextEditingController();
        _campos[clave]!.text = config[clave]?.toString() ?? '';
      });
      setState(() => _cargando = false);
    } catch (_) {
      setState(() => _cargando = false);
    }
  }

  @override
  void dispose() {
    _campos.values.forEach((c) => c.dispose());
    super.dispose();
  }

  Future<void> _guardar() async {
    setState(() => _guardando = true);
    final datos = <String, dynamic>{};
    _campos.forEach((clave, controller) {
      datos[clave] = controller.text;
    });
    await _api.actualizarConfiguracion(datos);
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
          content: Text('Configuración guardada'),
          backgroundColor: Colors.green),
    );
    setState(() => _guardando = false);
  }

  String _etiqueta(String clave) {
    final palabras = clave.split(RegExp('(?=[A-Z])'));
    return palabras.join(' ').replaceAll('_', ' ').trim();
  }

  @override
  Widget build(BuildContext context) {
    if (_cargando) {
      return const Center(child: CircularProgressIndicator());
    }

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        const Text('Configuración del sitio',
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
        const SizedBox(height: 16),
        ..._claves.map((clave) => Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: TextFormField(
                controller: _campos[clave],
                decoration: InputDecoration(labelText: _etiqueta(clave)),
                maxLines: clave == 'descripcion' ? 3 : 1,
              ),
            )),
        const SizedBox(height: 8),
        ElevatedButton(
          onPressed: _guardando ? null : _guardar,
          child: _guardando
              ? const SizedBox(
                  height: 20,
                  width: 20,
                  child: CircularProgressIndicator(
                      strokeWidth: 2, color: Colors.white),
                )
              : const Text('Guardar configuración'),
        ),
      ],
    );
  }
}

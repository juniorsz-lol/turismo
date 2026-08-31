import '../../../core/models/contenido.dart';
import '../../../core/models/usuario.dart';
import '../../../core/network/api_client.dart';

class AdminApi {
  final ApiClient _api = ApiClient.instance;

  // Dashboard
  Future<Map<String, dynamic>> getDashboard() async {
    final resp = await _api.get('/dashboard', autenticado: true);
    return resp['data'] ?? resp;
  }

  // Contenidos
  Future<ResultadoPaginadoContenido> listarContenidos({
    String? tipo,
    int pagina = 1,
    int limite = 20,
    String? buscar,
  }) async {
    final resp = await _api.get('/contenidos', autenticado: true, query: {
      if (tipo != null) 'tipo': tipo,
      'pagina': '$pagina',
      'limite': '$limite',
      if (buscar != null && buscar.isNotEmpty) 'buscar': buscar,
    });
    return ResultadoPaginadoContenido.fromJson(resp['data'] ?? resp);
  }

  Future<Contenido> crearContenido(Map<String, dynamic> datos) async {
    final resp =
        await _api.post('/contenidos', body: datos, autenticado: true);
    return Contenido.fromJson(resp['data'] ?? resp);
  }

  Future<Contenido> actualizarContenido(
      String id, Map<String, dynamic> datos) async {
    final resp =
        await _api.patch('/contenidos/$id', body: datos, autenticado: true);
    return Contenido.fromJson(resp['data'] ?? resp);
  }

  Future<void> eliminarContenido(String id) async {
    await _api.delete('/contenidos/$id', autenticado: true);
  }

  // Categorías
  Future<List<Categoria>> listarCategorias() async {
    final resp = await _api.get('/categorias', autenticado: true);
    final data = resp['data'] ?? resp;
    if (data is List) {
      return data.map((c) => Categoria.fromJson(c)).toList();
    }
    return [];
  }

  Future<Categoria> crearCategoria(Map<String, dynamic> datos) async {
    final resp =
        await _api.post('/categorias', body: datos, autenticado: true);
    return Categoria.fromJson(resp['data'] ?? resp);
  }

  // Banners
  Future<List<dynamic>> listarBanners() async {
    final resp = await _api.get('/banners', autenticado: true);
    final data = resp['data'] ?? resp;
    if (data is Map && data['datos'] is List) return data['datos'];
    if (data is List) return data;
    return [];
  }

  Future<void> crearBanner(Map<String, dynamic> datos) async {
    await _api.post('/banners', body: datos, autenticado: true);
  }

  Future<void> actualizarBanner(String id, Map<String, dynamic> datos) async {
    await _api.patch('/banners/$id', body: datos, autenticado: true);
  }

  Future<void> eliminarBanner(String id) async {
    await _api.delete('/banners/$id', autenticado: true);
  }

  // Mensajes
  Future<List<dynamic>> listarMensajes() async {
    final resp = await _api.get('/mensajes', autenticado: true);
    final data = resp['data'] ?? resp;
    if (data is Map && data['datos'] is List) return data['datos'];
    if (data is List) return data;
    return [];
  }

  Future<Map<String, dynamic>> obtenerMensaje(String id) async {
    final resp = await _api.get('/mensajes/$id', autenticado: true);
    return resp['data'] ?? resp;
  }

  Future<void> responderMensaje(
      String id, Map<String, dynamic> datos) async {
    await _api.post('/mensajes/$id/respuestas',
        body: datos, autenticado: true);
  }

  // Usuarios
  Future<List<dynamic>> listarUsuarios() async {
    final resp = await _api.get('/usuarios', autenticado: true);
    final data = resp['data'] ?? resp;
    if (data is Map && data['datos'] is List) return data['datos'];
    if (data is List) return data;
    return [];
  }

  Future<dynamic> crearUsuario(Map<String, dynamic> datos) async {
    final resp =
        await _api.post('/usuarios', body: datos, autenticado: true);
    return resp['data'] ?? resp;
  }

  // Configuración
  Future<Map<String, dynamic>> getConfiguracionAdmin() async {
    final resp = await _api.get('/configuracion');
    return resp['data'] ?? resp;
  }

  Future<Map<String, dynamic>> actualizarConfiguracion(
      Map<String, dynamic> datos) async {
    final resp =
        await _api.put('/configuracion', body: datos, autenticado: true);
    return resp['data'] ?? resp;
  }
}


import '../models/banner.dart';
import '../models/configuracion.dart';
import '../models/contenido.dart';
import '../models/usuario.dart';
import '../network/api_client.dart';

class TurismoApi {
  final ApiClient _api = ApiClient.instance;

  // Configuración
  Future<Configuracion> getConfiguracion() async {
    final resp = await _api.get('/configuracion');
    final data = resp['data'] ?? resp;
    return Configuracion.fromJson(data);
  }

  // Banners
  Future<List<Banner>> getBannersPublicos() async {
    final resp = await _api.get('/banners/publicos');
    final data = resp['data'] ?? resp;
    if (data is List) {
      return data.map((b) => Banner.fromJson(b)).toList();
    }
    return [];
  }

  // Contenidos públicos
  Future<ResultadoPaginadoContenido> getContenidosPublicos({
    String? tipo,
    int pagina = 1,
    int limite = 20,
    bool? destacado,
  }) async {
    final resp = await _api.get('/contenidos/publicos', query: {
      if (tipo != null) 'tipo': tipo,
      'pagina': '$pagina',
      'limite': '$limite',
      if (destacado != null) 'destacado': '$destacado',
    });
    final data = resp['data'] ?? resp;
    return ResultadoPaginadoContenido.fromJson(data);
  }

  Future<Contenido?> getContenidoPorSlug(String slug) async {
    try {
      final resp = await _api.get('/contenidos/publicos/$slug');
      final data = resp['data'] ?? resp;
      return Contenido.fromJson(data);
    } on ApiException {
      return null;
    }
  }

  // Categorías
  Future<List<Categoria>> getCategorias() async {
    final resp = await _api.get('/categorias/publicas');
    final data = resp['data'] ?? resp;
    if (data is List) {
      return data.map((c) => Categoria.fromJson(c)).toList();
    }
    return [];
  }

  // Páginas
  Future<Pagina?> getPagina(String slug) async {
    try {
      final resp = await _api.get('/paginas/publicas/$slug');
      final data = resp['data'] ?? resp;
      return Pagina.fromJson(data);
    } on ApiException {
      return null;
    }
  }

  // Contacto
  Future<void> enviarMensajeContacto({
    required String nombre,
    required String email,
    String? telefono,
    required String asunto,
    required String mensaje,
  }) async {
    await _api.post('/mensajes', body: {
      'nombre': nombre,
      'email': email,
      'telefono': telefono,
      'asunto': asunto,
      'mensaje': mensaje,
    });
  }
}

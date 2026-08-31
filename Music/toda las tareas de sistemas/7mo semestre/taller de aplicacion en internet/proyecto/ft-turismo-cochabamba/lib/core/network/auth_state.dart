import 'package:flutter/foundation.dart';
import '../models/usuario.dart';
import '../network/api_client.dart';

class AuthState extends ChangeNotifier {
  final ApiClient _api = ApiClient.instance;
  Usuario? _usuario;
  String? _token;

  Usuario? get usuario => _usuario;
  String? get token => _token;
  bool get isAuthenticated => _token != null;

  bool isAdmin() => _usuario?.rol == 'ADMIN';

  Future<void> login(String email, String contrasena) async {
    final resp = await _api.post('/auth/login', body: {
      'email': email,
      'contrasena': contrasena,
    });

    final data = resp['data'] ?? resp;
    _token = data['token'];
    _usuario = Usuario.fromJson(data['usuario'] ?? {});
    await _api.setToken(_token ?? '');
    notifyListeners();
  }

  Future<void> cargarSesion() async {
    try {
      final resp = await _api.get('/auth/perfil', autenticado: true);
      final data = resp['data'] ?? resp;
      _usuario = Usuario.fromJson(data);
      notifyListeners();
    } catch (_) {
      _usuario = null;
    }
  }

  Future<void> logout() async {
    _token = null;
    _usuario = null;
    await _api.clearToken();
    notifyListeners();
  }
}

import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class ApiException implements Exception {
  final String message;
  final int? statusCode;
  ApiException(this.message, {this.statusCode});

  @override
  String toString() => message;
}

class ApiClient {
  static const String _baseUrl = 'http://localhost:3000/api';
  String? _token;

  static final ApiClient instance = ApiClient._();

  ApiClient._();

  Future<String?> _getToken() async {
    if (_token != null) return _token;
    final prefs = await SharedPreferences.getInstance();
    _token = prefs.getString('token');
    return _token;
  }

  Future<void> setToken(String token) async {
    _token = token;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('token', token);
  }

  Future<void> clearToken() async {
    _token = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('token');
  }

  Map<String, String> _headers({bool json = true, String? token}) {
    return {
      if (json) 'Content-Type': 'application/json',
      if (token != null) 'Authorization': 'Bearer $token',
    };
  }

  dynamic _decodificar(http.Response resp) {
    if (resp.statusCode >= 200 && resp.statusCode < 300) {
      if (resp.body.isEmpty) return null;
      return jsonDecode(resp.body);
    }

    String mensaje = 'Error del servidor (${resp.statusCode}).';
    try {
      final cuerpo = jsonDecode(resp.body);
      final message = cuerpo['message'];
      if (message is List && message.isNotEmpty) {
        mensaje = message.join('\n');
      } else if (message is String) {
        mensaje = message;
      }
    } catch (_) {}

    throw ApiException(mensaje, statusCode: resp.statusCode);
  }

  Future<dynamic> get(String ruta,
      {Map<String, String>? query, bool autenticado = false}) async {
    final token = autenticado ? await _getToken() : null;
    final uri = Uri.parse('$_baseUrl$ruta').replace(queryParameters: query);
    final resp = await http.get(uri, headers: _headers(token: token));
    return _decodificar(resp);
  }

  Future<dynamic> post(String ruta,
      {Map<String, dynamic>? body,
      bool autenticado = false,
      bool formData = false}) async {
    final token = autenticado ? await _getToken() : null;

    late http.Response resp;
    if (formData) {
      final request = http.MultipartRequest(
        'POST',
        Uri.parse('$_baseUrl$ruta'),
      );
      if (body != null) {
        body.forEach((key, value) {
          if (value is List) {
            for (final item in value) {
              request.fields[key] = item.toString();
            }
          } else {
            request.fields[key] = value.toString();
          }
        });
      }
      request.headers.addAll(_headers(json: false, token: token));
      final streamed = await request.send();
      resp = await http.Response.fromStream(streamed);
    } else {
      resp = await http.post(
        Uri.parse('$_baseUrl$ruta'),
        headers: _headers(token: token),
        body: body != null ? jsonEncode(body) : null,
      );
    }
    return _decodificar(resp);
  }

  Future<dynamic> put(String ruta,
      {Map<String, dynamic>? body, bool autenticado = false}) async {
    final token = autenticado ? await _getToken() : null;
    final resp = await http.put(
      Uri.parse('$_baseUrl$ruta'),
      headers: _headers(token: token),
      body: body != null ? jsonEncode(body) : null,
    );
    return _decodificar(resp);
  }

  Future<dynamic> patch(String ruta,
      {Map<String, dynamic>? body, bool autenticado = false}) async {
    final token = autenticado ? await _getToken() : null;
    final resp = await http.patch(
      Uri.parse('$_baseUrl$ruta'),
      headers: _headers(token: token),
      body: body != null ? jsonEncode(body) : null,
    );
    return _decodificar(resp);
  }

  Future<dynamic> delete(String ruta, {bool autenticado = false}) async {
    final token = autenticado ? await _getToken() : null;
    final resp = await http.delete(
      Uri.parse('$_baseUrl$ruta'),
      headers: _headers(token: token),
    );
    return _decodificar(resp);
  }
}

class Usuario {
  final String id;
  final String nombre;
  final String? apellido;
  final String email;
  final String? telefono;
  final String rol;
  final bool activo;
  final DateTime? ultimoAcceso;

  Usuario({
    required this.id,
    required this.nombre,
    this.apellido,
    required this.email,
    this.telefono,
    required this.rol,
    required this.activo,
    this.ultimoAcceso,
  });

  factory Usuario.fromJson(Map<String, dynamic> json) {
    return Usuario(
      id: json['id']?.toString() ?? json['_id']?.toString() ?? '',
      nombre: json['nombre'] ?? '',
      apellido: json['apellido'],
      email: json['email'] ?? '',
      telefono: json['telefono'],
      rol: json['rol'] ?? 'EDITOR',
      activo: json['activo'] ?? true,
      ultimoAcceso: json['ultimoAcceso'] != null
          ? DateTime.tryParse(json['ultimoAcceso'].toString())
          : null,
    );
  }
}

class Categoria {
  final String id;
  final String nombre;
  final String slug;
  final String? descripcion;
  final bool activo;

  Categoria({
    required this.id,
    required this.nombre,
    required this.slug,
    this.descripcion,
    required this.activo,
  });

  factory Categoria.fromJson(Map<String, dynamic> json) {
    return Categoria(
      id: json['id']?.toString() ?? json['_id']?.toString() ?? '',
      nombre: json['nombre'] ?? '',
      slug: json['slug'] ?? '',
      descripcion: json['descripcion'],
      activo: json['activo'] ?? true,
    );
  }
}

class Pagina {
  final String id;
  final String titulo;
  final String slug;
  final String? contenido;
  final bool publicada;

  Pagina({
    required this.id,
    required this.titulo,
    required this.slug,
    this.contenido,
    required this.publicada,
  });

  factory Pagina.fromJson(Map<String, dynamic> json) {
    return Pagina(
      id: json['id']?.toString() ?? json['_id']?.toString() ?? '',
      titulo: json['titulo'] ?? '',
      slug: json['slug'] ?? '',
      contenido: json['contenido'],
      publicada: json['publicada'] ?? false,
    );
  }
}

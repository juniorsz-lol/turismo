class Banner {
  final String id;
  final String titulo;
  final String? subtitulo;
  final String imagen;
  final String? enlace;
  final String? textoBoton;
  final bool activo;
  final int orden;

  Banner({
    required this.id,
    required this.titulo,
    this.subtitulo,
    required this.imagen,
    this.enlace,
    this.textoBoton,
    required this.activo,
    required this.orden,
  });

  factory Banner.fromJson(Map<String, dynamic> json) {
    return Banner(
      id: json['id']?.toString() ?? json['_id']?.toString() ?? '',
      titulo: json['titulo'] ?? '',
      subtitulo: json['subtitulo'],
      imagen: json['imagen'] ?? '',
      enlace: json['enlace'],
      textoBoton: json['textoBoton'],
      activo: json['activo'] ?? true,
      orden: (json['orden'] as num?)?.toInt() ?? 0,
    );
  }
}

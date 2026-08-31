class Contenido {
  final String id;
  final String tipo;
  final String titulo;
  final String? slug;
  final String? resumen;
  final String? descripcion;
  final String? imagenPortada;
  final String estado;
  final bool destacado;
  final int orden;
  final String? duracion;
  final double? precio;
  final String? itinerario;
  final String? serviciosIncluidos;
  final String? categoriaId;
  final String? categoriaNombre;
  final List<String> etiquetas;
  final DateTime? createdAt;
  final DateTime? fechaPublicacion;

  Contenido({
    required this.id,
    required this.tipo,
    required this.titulo,
    this.slug,
    this.resumen,
    this.descripcion,
    this.imagenPortada,
    required this.estado,
    required this.destacado,
    required this.orden,
    this.duracion,
    this.precio,
    this.itinerario,
    this.serviciosIncluidos,
    this.categoriaId,
    this.categoriaNombre,
    this.etiquetas = const [],
    this.createdAt,
    this.fechaPublicacion,
  });

  factory Contenido.fromJson(Map<String, dynamic> json) {
    final categoria = json['categoriaId'];
    final categoriaNombre = categoria is Map
        ? categoria['nombre']?.toString()
        : null;

    final etiquetasJson = json['etiquetas'];
    List<String> etiquetas = [];
    if (etiquetasJson is List) {
      etiquetas = etiquetasJson.map((e) {
        if (e is Map) return e['nombre']?.toString() ?? '';
        return e.toString();
      }).toList();
    }

    return Contenido(
      id: json['id']?.toString() ?? json['_id']?.toString() ?? '',
      tipo: json['tipo']?.toString() ?? '',
      titulo: json['titulo'] ?? '',
      slug: json['slug'],
      resumen: json['resumen'],
      descripcion: json['descripcion'],
      imagenPortada: json['imagenPortada'],
      estado: json['estado'] ?? 'BORRADOR',
      destacado: json['destacado'] ?? false,
      orden: (json['orden'] as num?)?.toInt() ?? 0,
      duracion: json['duracion'],
      precio: (json['precio'] as num?)?.toDouble(),
      itinerario: json['itinerario'],
      serviciosIncluidos: json['serviciosIncluidos'],
      categoriaId: json['categoriaId']?.toString(),
      categoriaNombre: categoriaNombre,
      etiquetas: etiquetas,
      createdAt:
          json['createdAt'] != null ? DateTime.tryParse(json['createdAt'].toString()) : null,
      fechaPublicacion: json['fechaPublicacion'] != null
          ? DateTime.tryParse(json['fechaPublicacion'].toString())
          : null,
    );
  }
}

class ResultadoPaginadoContenido {
  final List<Contenido> datos;
  final int total;
  final int pagina;
  final int limite;
  final int totalPaginas;

  ResultadoPaginadoContenido({
    required this.datos,
    required this.total,
    required this.pagina,
    required this.limite,
    required this.totalPaginas,
  });

  factory ResultadoPaginadoContenido.fromJson(Map<String, dynamic> json) {
    final datosJson = json['datos'];
    List<Contenido> datos = [];
    if (datosJson is List) {
      datos = datosJson.map((d) => Contenido.fromJson(d)).toList();
    }
    return ResultadoPaginadoContenido(
      datos: datos,
      total: (json['total'] as num?)?.toInt() ?? 0,
      pagina: (json['pagina'] as num?)?.toInt() ?? 1,
      limite: (json['limite'] as num?)?.toInt() ?? 10,
      totalPaginas: (json['totalPaginas'] as num?)?.toInt() ?? 1,
    );
  }
}

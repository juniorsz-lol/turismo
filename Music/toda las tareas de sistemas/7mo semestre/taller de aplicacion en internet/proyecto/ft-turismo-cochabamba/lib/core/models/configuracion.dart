class Configuracion {
  final String? id;
  final String nombreSitio;
  final String? descripcion;
  final String? telefono;
  final String? celular;
  final String? email;
  final String? direccion;
  final String? whatsapp;
  final String? horarioAtencion;
  final String? logo;
  final String? facebook;
  final String? instagram;
  final String? youtube;
  final String? tiktok;
  final String? googleMaps;
  final String? seoTitulo;
  final String? seoDescripcion;

  Configuracion({
    this.id,
    required this.nombreSitio,
    this.descripcion,
    this.telefono,
    this.celular,
    this.email,
    this.direccion,
    this.whatsapp,
    this.horarioAtencion,
    this.logo,
    this.facebook,
    this.instagram,
    this.youtube,
    this.tiktok,
    this.googleMaps,
    this.seoTitulo,
    this.seoDescripcion,
  });

  factory Configuracion.fromJson(Map<String, dynamic> json) {
    return Configuracion(
      id: json['id']?.toString(),
      nombreSitio: json['nombreSitio'] ?? 'Turismo de Cochabamba',
      descripcion: json['descripcion'],
      telefono: json['telefono'],
      celular: json['celular'],
      email: json['email'],
      direccion: json['direccion'],
      whatsapp: json['whatsapp'],
      horarioAtencion: json['horarioAtencion'],
      logo: json['logo'],
      facebook: json['facebook'],
      instagram: json['instagram'],
      youtube: json['youtube'],
      tiktok: json['tiktok'],
      googleMaps: json['googleMaps'],
      seoTitulo: json['seoTitulo'],
      seoDescripcion: json['seoDescripcion'],
    );
  }
}

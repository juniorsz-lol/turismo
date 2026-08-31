import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../core/models/contenido.dart';
import 'app_network_image.dart';

class ContenidoCard extends StatelessWidget {
  final Contenido contenido;
  const ContenidoCard({super.key, required this.contenido});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () {
        if (contenido.slug != null) {
          context.push('/detalle/${contenido.slug}');
        }
      },
      borderRadius: BorderRadius.circular(12),
      child: Card(
        clipBehavior: Clip.antiAlias,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SizedBox(
              height: 140,
              width: double.infinity,
              child: AppNetworkImage(url: contenido.imagenPortada),
            ),
            Padding(
              padding: const EdgeInsets.all(12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    contenido.titulo,
                    style: const TextStyle(
                      fontWeight: FontWeight.bold,
                      fontSize: 16,
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                  if (contenido.resumen != null &&
                      contenido.resumen!.isNotEmpty) ...[
                    const SizedBox(height: 4),
                    Text(
                      contenido.resumen!,
                      style: TextStyle(color: Colors.grey.shade600),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                  if (contenido.precio != null) ...[
                    const SizedBox(height: 6),
                    Text(
                      '\$${contenido.precio!.toStringAsFixed(2)}',
                      style: const TextStyle(
                        color: Colors.green,
                        fontWeight: FontWeight.bold,
                        fontSize: 14,
                      ),
                    ),
                  ],
                  if (contenido.duracion != null) ...[
                    const SizedBox(height: 4),
                    Row(
                      children: [
                        const Icon(Icons.schedule, size: 14),
                        const SizedBox(width: 4),
                        Text(contenido.duracion!, style: const TextStyle(fontSize: 12)),
                      ],
                    ),
                  ],
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

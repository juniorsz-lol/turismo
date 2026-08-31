import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';

class AppNetworkImage extends StatelessWidget {
  final String? url;
  final String? placeholderText;
  final double? height;
  final double? width;
  final BoxFit fit;

  const AppNetworkImage({
    super.key,
    this.url,
    this.placeholderText,
    this.height,
    this.width,
    this.fit = BoxFit.cover,
  });

  @override
  Widget build(BuildContext context) {
    final imageUrl = url;
    if (imageUrl == null || imageUrl.isEmpty) {
      return _placeholder(context);
    }

    final fullUrl = imageUrl.startsWith('http')
        ? imageUrl
        : 'http://localhost:3000$imageUrl';

    return CachedNetworkImage(
      imageUrl: fullUrl,
      height: height,
      width: width,
      fit: fit,
      placeholder: (context, url) => _placeholder(context),
      errorWidget: (context, url, error) => _placeholder(context),
    );
  }

  Widget _placeholder(BuildContext context) {
    return Container(
      height: height,
      width: width,
      color: Colors.grey.shade200,
      alignment: Alignment.center,
      child: Icon(
        Icons.image_not_supported_outlined,
        color: Colors.grey.shade400,
        size: 40,
      ),
    );
  }
}

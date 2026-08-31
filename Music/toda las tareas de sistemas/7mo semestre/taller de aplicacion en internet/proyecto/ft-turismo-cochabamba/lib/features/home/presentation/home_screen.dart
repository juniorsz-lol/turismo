import 'package:carousel_slider/carousel_slider.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../../core/models/banner.dart';
import '../../../core/models/contenido.dart';
import '../../../core/network/turismo_api.dart';
import '../../../shared/widgets/app_network_image.dart';
import '../../../shared/widgets/contenido_card.dart';
import '../../../shared/widgets/loading_view.dart';
import '../../../shared/widgets/empty_view.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final TurismoApi _api = TurismoApi();
  bool _cargando = true;
  String? _error;
  List<Banner> _banners = [];
  List<Contenido> _destacados = [];

  @override
  void initState() {
    super.initState();
    _cargarDatos();
  }

  Future<void> _cargarDatos() async {
    setState(() {
      _cargando = true;
      _error = null;
    });
    try {
      final banners = await _api.getBannersPublicos();
      final contenidos = await _api.getContenidosPublicos(
        destacado: true,
        limite: 10,
      );
      setState(() {
        _banners = banners;
        _destacados = contenidos.datos;
        _cargando = false;
      });
    } catch (e) {
      setState(() {
        _error = e.toString();
        _cargando = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Turismo de Cochabamba'),
        actions: [
          IconButton(
            icon: const Icon(Icons.admin_panel_settings),
            onPressed: () => context.push('/admin'),
          ),
          IconButton(
            icon: const Icon(Icons.menu),
            onPressed: () => _showMenu(context),
          ),
        ],
      ),
      body: RefreshIndicator(
        onRefresh: _cargarDatos,
        child: _buildBody(),
      ),
    );
  }

  void _showMenu(BuildContext context) {
    showModalBottomSheet(
      context: context,
      builder: (ctx) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ListTile(
              leading: const Icon(Icons.place),
              title: const Text('Destinos'),
              onTap: () {
                Navigator.pop(ctx);
                context.push('/destinos');
              },
            ),
            ListTile(
              leading: const Icon(Icons.card_travel),
              title: const Text('Paquetes'),
              onTap: () {
                Navigator.pop(ctx);
                context.push('/paquetes');
              },
            ),
            ListTile(
              leading: const Icon(Icons.article),
              title: const Text('Noticias'),
              onTap: () {
                Navigator.pop(ctx);
                context.push('/noticias');
              },
            ),
            ListTile(
              leading: const Icon(Icons.mail),
              title: const Text('Contacto'),
              onTap: () {
                Navigator.pop(ctx);
                context.push('/contacto');
              },
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildBody() {
    if (_cargando) return const LoadingView(message: 'Cargando...');
    if (_error != null) {
      return Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('No se pudo cargar el contenido'),
            const SizedBox(height: 8),
            Text(_error!),
          ],
        ),
      );
    }

    return ListView(
      padding: const EdgeInsets.only(bottom: 24),
      children: [
        if (_banners.isNotEmpty) ...[
          const SizedBox(height: 8),
          _buildCarousel(),
          const SizedBox(height: 8),
          _buildIndicadores(),
        ],
        const Padding(
          padding: EdgeInsets.all(16),
          child: Text(
            'Destacados',
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
          ),
        ),
        if (_destacados.isEmpty)
          const EmptyView(message: 'No hay contenidos destacados aún.')
        else
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            padding: const EdgeInsets.symmetric(horizontal: 16),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              childAspectRatio: 0.72,
              crossAxisSpacing: 12,
              mainAxisSpacing: 12,
            ),
            itemCount: _destacados.length,
            itemBuilder: (context, index) =>
                ContenidoCard(contenido: _destacados[index]),
          ),
      ],
    );
  }

  int _indiceActual = 0;

  Widget _buildCarousel() {
    return CarouselSlider.builder(
      itemCount: _banners.length,
      options: CarouselOptions(
        height: 180,
        viewportFraction: 1,
        autoPlay: true,
        autoPlayInterval: const Duration(seconds: 4),
        onPageChanged: (index, reason) {
          setState(() => _indiceActual = index);
        },
      ),
      itemBuilder: (context, index, realIndex) {
        final banner = _banners[index];
        return ClipRRect(
          child: Container(
            margin: const EdgeInsets.symmetric(horizontal: 4),
            child: Stack(
              fit: StackFit.expand,
              children: [
                AppNetworkImage(url: banner.imagen),
                Container(
                  decoration: const BoxDecoration(
                    gradient: LinearGradient(
                      begin: Alignment.bottomCenter,
                      end: Alignment.topCenter,
                      colors: [Colors.black54, Colors.transparent],
                    ),
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.end,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        banner.titulo,
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      if (banner.subtitulo != null) ...[
                        const SizedBox(height: 4),
                        Text(
                          banner.subtitulo!,
                          style: const TextStyle(color: Colors.white70),
                        ),
                      ],
                    ],
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildIndicadores() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: List.generate(_banners.length, (i) {
        return AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          margin: const EdgeInsets.symmetric(horizontal: 3),
          width: _indiceActual == i ? 16 : 6,
          height: 6,
          decoration: BoxDecoration(
            color: _indiceActual == i
                ? Theme.of(context).colorScheme.primary
                : Colors.grey.shade300,
            borderRadius: BorderRadius.circular(3),
          ),
        );
      }),
    );
  }
}

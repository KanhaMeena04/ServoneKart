import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../api_constants.dart';
import '../theme/app_colors.dart';

class VendorOffersScreen extends StatefulWidget {
  const VendorOffersScreen({super.key});

  @override
  State<VendorOffersScreen> createState() => _VendorOffersScreenState();
}

class _VendorOffersScreenState extends State<VendorOffersScreen> {
  List<Map<String, dynamic>> _offers = [];
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _fetchOffers();
  }

  Future<Map<String, String>> _headers() async {
    final prefs = await SharedPreferences.getInstance();
    final token = prefs.getString('token') ?? ApiConstants.authToken;
    return {
      'Content-Type': 'application/json',
      if (token.isNotEmpty) 'Authorization': 'Bearer $token',
    };
  }

  Future<void> _fetchOffers() async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final res = await http
          .get(
            Uri.parse('${ApiConstants.baseUrl}/restaurants/promocode'),
            headers: await _headers(),
          )
          .timeout(const Duration(seconds: 12));
      if (!mounted) return;
      final decoded = jsonDecode(res.body);
      if (res.statusCode == 200) {
        final raw = decoded is List
            ? decoded
            : (decoded['promocodes'] ?? decoded['data'] ?? []);
        setState(() {
          _offers = (raw as List)
              .map((e) => Map<String, dynamic>.from(e as Map))
              .toList();
          _loading = false;
        });
      } else {
        setState(() {
          _error = decoded['message']?.toString() ?? 'Failed to load offers';
          _loading = false;
        });
      }
    } catch (e) {
      if (mounted) {
        setState(() {
          _error = 'Network error: $e';
          _loading = false;
        });
      }
    }
  }

  Future<void> _deleteOffer(String id) async {
    try {
      final res = await http
          .delete(
            Uri.parse('${ApiConstants.baseUrl}/restaurants/promocode/$id'),
            headers: await _headers(),
          )
          .timeout(const Duration(seconds: 10));
      if (res.statusCode == 200) {
        _fetchOffers();
      }
    } catch (_) {}
  }

  Future<void> _toggleStatus(Map<String, dynamic> offer) async {
    final nextStatus = offer['status'] == 'active' ? 'inactive' : 'active';
    try {
      final res = await http
          .put(
            Uri.parse('${ApiConstants.baseUrl}/restaurants/promocode/${offer['_id']}'),
            headers: await _headers(),
            body: jsonEncode({'status': nextStatus}),
          )
          .timeout(const Duration(seconds: 10));
      if (res.statusCode == 200) _fetchOffers();
    } catch (_) {}
  }

  void _openCreateOfferModal() {
    final titleCtrl = TextEditingController();
    final codeCtrl = TextEditingController();
    final descCtrl = TextEditingController();
    final valCtrl = TextEditingController(text: '10');
    final minOrderCtrl = TextEditingController(text: '199');
    final maxDiscCtrl = TextEditingController(text: '100');
    String offerType = 'percent';
    bool saving = false;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) {
        return StatefulBuilder(
          builder: (modalCtx, setModalState) {
            return Padding(
              padding: EdgeInsets.fromLTRB(
                20,
                16,
                20,
                MediaQuery.of(modalCtx).viewInsets.bottom + 24,
              ),
              child: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Create Store Offer / Discount',
                      style: GoogleFonts.poppins(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 14),
                    TextField(
                      controller: titleCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Offer Title *',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 12),
                    TextField(
                      controller: codeCtrl,
                      textCapitalization: TextCapitalization.characters,
                      decoration: const InputDecoration(
                        labelText: 'Promo Code (e.g. SAVE20) *',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 12),
                    DropdownButtonFormField<String>(
                      initialValue: offerType,
                      decoration: const InputDecoration(
                        labelText: 'Discount Type',
                        border: OutlineInputBorder(),
                      ),
                      items: const [
                        DropdownMenuItem(value: 'percent', child: Text('Percentage (%)')),
                        DropdownMenuItem(value: 'amount', child: Text('Flat Amount (₹)')),
                      ],
                      onChanged: (v) => setModalState(() => offerType = v ?? 'percent'),
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: TextField(
                            controller: valCtrl,
                            keyboardType: TextInputType.number,
                            decoration: InputDecoration(
                              labelText: offerType == 'percent' ? 'Discount %' : 'Flat ₹ Off',
                              border: const OutlineInputBorder(),
                            ),
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: TextField(
                            controller: minOrderCtrl,
                            keyboardType: TextInputType.number,
                            decoration: const InputDecoration(
                              labelText: 'Min Order (₹)',
                              border: OutlineInputBorder(),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    TextField(
                      controller: maxDiscCtrl,
                      keyboardType: TextInputType.number,
                      decoration: const InputDecoration(
                        labelText: 'Max Discount Cap (₹)',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 12),
                    TextField(
                      controller: descCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Description',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 18),
                    SizedBox(
                      width: double.infinity,
                      height: 48,
                      child: ElevatedButton(
                        onPressed: saving
                            ? null
                            : () async {
                                if (titleCtrl.text.trim().isEmpty || codeCtrl.text.trim().isEmpty) {
                                  ScaffoldMessenger.of(context).showSnackBar(
                                    const SnackBar(content: Text('Title and Promo Code are required')),
                                  );
                                  return;
                                }
                                setModalState(() => saving = true);
                                try {
                                  final now = DateTime.now();
                                  final res = await http.post(
                                    Uri.parse('${ApiConstants.baseUrl}/restaurants/promocode'),
                                    headers: await _headers(),
                                    body: jsonEncode({
                                      'title': titleCtrl.text.trim(),
                                      'code': codeCtrl.text.trim().toUpperCase(),
                                      'description': descCtrl.text.trim().isEmpty
                                          ? '${titleCtrl.text.trim()} offer'
                                          : descCtrl.text.trim(),
                                      'offerType': offerType,
                                      'discountValue': double.tryParse(valCtrl.text) ?? 10,
                                      'minOrderValue': double.tryParse(minOrderCtrl.text) ?? 0,
                                      'maxDiscountAmount': double.tryParse(maxDiscCtrl.text) ?? 100,
                                      'availableFrom': now.toIso8601String(),
                                      'expiryDate': now.add(const Duration(days: 90)).toIso8601String(),
                                      'status': 'active',
                                    }),
                                  );
                                  if (res.statusCode == 200 || res.statusCode == 201) {
                                    if (mounted) Navigator.pop(modalCtx);
                                    _fetchOffers();
                                  } else {
                                    final err = jsonDecode(res.body);
                                    if (mounted) {
                                      ScaffoldMessenger.of(context).showSnackBar(
                                        SnackBar(content: Text(err['message']?.toString() ?? 'Failed to create offer')),
                                      );
                                    }
                                  }
                                } catch (e) {
                                  if (mounted) {
                                    ScaffoldMessenger.of(context).showSnackBar(
                                      SnackBar(content: Text('Error: $e')),
                                    );
                                  }
                                } finally {
                                  if (modalCtx.mounted) setModalState(() => saving = false);
                                }
                              },
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppColors.primaryGreen,
                          foregroundColor: Colors.white,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                        ),
                        child: Text(saving ? 'Creating...' : 'Publish Offer'),
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5FAF8),
      appBar: AppBar(
        title: Text('Offers & Discounts', style: GoogleFonts.poppins(fontWeight: FontWeight.bold)),
        backgroundColor: Colors.white,
        foregroundColor: Colors.black87,
        elevation: 0,
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: _openCreateOfferModal,
        backgroundColor: AppColors.primaryGreen,
        foregroundColor: Colors.white,
        icon: const Icon(Icons.local_offer_outlined),
        label: const Text('New Offer'),
      ),
      body: _loading
          ? const Center(child: CircularProgressIndicator(color: AppColors.primaryGreen))
          : _error != null
              ? Center(child: Text(_error!, style: const TextStyle(color: Colors.red)))
              : _offers.isEmpty
                  ? Center(
                      child: Text(
                        'No store offers yet.\nTap "New Offer" to launch a discount promo.',
                        textAlign: TextAlign.center,
                        style: GoogleFonts.poppins(color: Colors.grey[600]),
                      ),
                    )
                  : RefreshIndicator(
                      onRefresh: _fetchOffers,
                      child: ListView.separated(
                        padding: const EdgeInsets.all(16),
                        itemCount: _offers.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 12),
                        itemBuilder: (context, idx) {
                          final o = _offers[idx];
                          final active = o['status'] == 'active';
                          final isPct = o['offerType'] == 'percent';
                          return Container(
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(16),
                              border: Border.all(color: Colors.grey[200]!),
                            ),
                            child: Row(
                              children: [
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Row(
                                        children: [
                                          Container(
                                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                                            decoration: BoxDecoration(
                                              color: AppColors.primaryGreen.withValues(alpha: 0.12),
                                              borderRadius: BorderRadius.circular(6),
                                            ),
                                            child: Text(
                                              (o['code'] ?? '').toString(),
                                              style: GoogleFonts.poppins(
                                                fontSize: 12,
                                                fontWeight: FontWeight.bold,
                                                color: AppColors.primaryGreen,
                                              ),
                                            ),
                                          ),
                                          const SizedBox(width: 8),
                                          Text(
                                            isPct
                                                ? '${o['discountValue']}% OFF'
                                                : '₹${o['discountValue']} OFF',
                                            style: GoogleFonts.poppins(
                                              fontSize: 12,
                                              fontWeight: FontWeight.w700,
                                            ),
                                          ),
                                        ],
                                      ),
                                      const SizedBox(height: 6),
                                      Text(
                                        (o['title'] ?? '').toString(),
                                        style: GoogleFonts.poppins(fontWeight: FontWeight.bold, fontSize: 14),
                                      ),
                                      Text(
                                        'Min order ₹${o['minOrderValue'] ?? 0}',
                                        style: GoogleFonts.poppins(fontSize: 11, color: Colors.grey[600]),
                                      ),
                                    ],
                                  ),
                                ),
                                Switch(
                                  value: active,
                                  onChanged: (_) => _toggleStatus(o),
                                  activeThumbColor: AppColors.primaryGreen,
                                ),
                                IconButton(
                                  icon: const Icon(Icons.delete_outline, color: Colors.redAccent),
                                  onPressed: () => _deleteOffer((o['_id'] ?? '').toString()),
                                ),
                              ],
                            ),
                          );
                        },
                      ),
                    ),
    );
  }
}

import 'package:flutter/material.dart';
import '../../core/services/api_service.dart';
import '../../models/user_order.dart';
import '../../models/user_profile.dart';

class RepairIssueItem {
  final String id;
  final String title;
  final String subtitle;
  final int price;
  final String duration;
  final IconData icon;
  final Color color;

  const RepairIssueItem({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.price,
    required this.duration,
    required this.icon,
    required this.color,
  });
}

const List<RepairIssueItem> _kRepairIssues = [
  RepairIssueItem(
    id: 'screen',
    title: 'Display / Screen Replacement',
    subtitle: 'Cracked glass, dead pixels, or touch issue',
    price: 3499,
    duration: '45 mins',
    icon: Icons.phone_android_rounded,
    color: Color(0xFFEA580C),
  ),
  RepairIssueItem(
    id: 'battery',
    title: 'Battery Replacement',
    subtitle: 'Fast drain or battery health below 80%',
    price: 1799,
    duration: '30 mins',
    icon: Icons.battery_charging_full_rounded,
    color: Color(0xFFD97706),
  ),
  RepairIssueItem(
    id: 'port',
    title: 'Charging Port / Type-C',
    subtitle: 'Loose cable or slow charging detection',
    price: 1199,
    duration: '30 mins',
    icon: Icons.usb_rounded,
    color: Color(0xFF2563EB),
  ),
  RepairIssueItem(
    id: 'camera',
    title: 'Camera Lens / Module',
    subtitle: 'Blurry focus, OIS shake, or lens crack',
    price: 2499,
    duration: '45 mins',
    icon: Icons.camera_alt_rounded,
    color: Color(0xFF7C3AED),
  ),
  RepairIssueItem(
    id: 'speaker',
    title: 'Speaker / Mic Repair',
    subtitle: 'Muffled call audio or crackling speaker',
    price: 999,
    duration: '30 mins',
    icon: Icons.volume_up_rounded,
    color: Color(0xFFEA580C),
  ),
  RepairIssueItem(
    id: 'board',
    title: 'Water Damage / Motherboard',
    subtitle: 'Liquid spill recovery or no-power IC fix',
    price: 3999,
    duration: '24 hrs',
    icon: Icons.memory_rounded,
    color: Color(0xFFE11D48),
  ),
];

class RepairWorkflowScreen extends StatefulWidget {
  final UserProfile userProfile;
  final Function(UserOrder) onOrderCreated;

  const RepairWorkflowScreen({
    super.key,
    required this.userProfile,
    required this.onOrderCreated,
  });

  @override
  State<RepairWorkflowScreen> createState() => _RepairWorkflowScreenState();
}

class _RepairWorkflowScreenState extends State<RepairWorkflowScreen> {
  int _step = 0; // 0: Category, 1: Brand, 2: Model, 3: Issues, 4: Booking
  String _selectedCategory = 'Smartphones';
  String _selectedBrand = 'Apple';
  final TextEditingController _modelCtrl = TextEditingController();
  late final TextEditingController _nameCtrl;
  late final TextEditingController _phoneCtrl;
  late final TextEditingController _addressCtrl;
  final Set<String> _selectedIssues = {'screen'};
  String _timeSlot = '10:00 AM - 01:00 PM';
  bool _submitting = false;
  String? _bookingId;

  final Map<String, List<String>> _brandsByCategory = const {
    'Smartphones': ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Vivo', 'OPPO', 'Nothing', 'Realme', 'Motorola'],
    'Laptops': ['Apple', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'MSI'],
    'Tablets': ['Apple', 'Samsung', 'OnePlus', 'Lenovo'],
    'Cameras': ['Canon', 'Sony', 'Nikon', 'Fujifilm', 'LUMIX'],
  };

  final Map<String, List<String>> _popularModels = const {
    'Apple': ['iPhone 16 Pro Max', 'iPhone 15 Pro', 'iPhone 14 Pro', 'iPhone 13', 'MacBook Air M2', 'iPad Pro M4'],
    'Samsung': ['Galaxy S24 Ultra', 'Galaxy Z Fold 6', 'Galaxy S23', 'Galaxy Tab S9'],
    'Google': ['Pixel 9 Pro', 'Pixel 8 Pro', 'Pixel 7a'],
    'OnePlus': ['OnePlus 12 5G', 'OnePlus 12R', 'OnePlus 11'],
    'Xiaomi': ['Xiaomi 14 Ultra', 'Redmi Note 13 Pro'],
    'Vivo': ['Vivo X100 Pro', 'Vivo V30 Pro'],
    'OPPO': ['OPPO Find X7 Ultra', 'OPPO Reno 11'],
    'Nothing': ['Nothing Phone (2)', 'Nothing Phone (2a)'],
  };

  @override
  void initState() {
    super.initState();
    _nameCtrl = TextEditingController(text: widget.userProfile.name);
    _phoneCtrl = TextEditingController(text: widget.userProfile.phone);
    _addressCtrl = TextEditingController(text: widget.userProfile.address);
    _modelCtrl.text = 'iPhone 15 Pro';
  }

  @override
  void dispose() {
    _modelCtrl.dispose();
    _nameCtrl.dispose();
    _phoneCtrl.dispose();
    _addressCtrl.dispose();
    super.dispose();
  }

  int get _totalPrice {
    int sum = 0;
    for (final issue in _kRepairIssues) {
      if (_selectedIssues.contains(issue.id)) {
        sum += issue.price;
      }
    }
    if (_selectedIssues.length >= 2) {
      sum = (sum * 0.9).round();
    }
    return sum;
  }

  Future<void> _submitBooking() async {
    if (_modelCtrl.text.trim().isEmpty ||
        _phoneCtrl.text.trim().isEmpty ||
        _addressCtrl.text.trim().isEmpty ||
        _selectedIssues.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please fill model, phone, address and select an issue')),
      );
      return;
    }

    setState(() => _submitting = true);
    final id = 'REP-${DateTime.now().millisecondsSinceEpoch.toString().substring(7)}';
    final issueTitles = _kRepairIssues
        .where((i) => _selectedIssues.contains(i.id))
        .map((i) => i.title)
        .join(', ');

    final today = DateTime.now().toIso8601String().split('T').first;
    final order = UserOrder(
      id: id,
      orderNumber: id,
      type: 'repair',
      device: '$_selectedBrand ${_modelCtrl.text.trim()} (Repair: $issueTitles)',
      amount: _totalPrice,
      status: 'Order Placed',
      rawStatus: 'created',
      otp: '4829',
      date: today,
      pickupDate: today,
      pickupSlot: _timeSlot,
      address: _addressCtrl.text.trim(),
      paymentMethod: 'Pay After Repair',
      timelineSteps: const ['Booked', 'Technician Assigned', 'Repairing', 'Completed'],
      currentStep: 0,
    );

    try {
      await ApiService.createOrder({
        'id': id,
        'orderNumber': id,
        'orderType': 'Repair',
        'type': 'repair',
        'device': order.device,
        'amount': _totalPrice,
        'estimatedPrice': _totalPrice,
        'status': 'Confirmed',
        'customerName': _nameCtrl.text.trim(),
        'customerPhone': _phoneCtrl.text.trim(),
        'address': _addressCtrl.text.trim(),
        'pickupSlot': _timeSlot,
      });
    } catch (_) {}

    widget.onOrderCreated(order);
    if (mounted) {
      setState(() {
        _submitting = false;
        _bookingId = id;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    const tealPrimary = Color(0xFFEA580C);
    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        foregroundColor: const Color(0xFF0F172A),
        title: const Text(
          'Doorstep Device Repair',
          style: TextStyle(fontWeight: FontWeight.w800, fontSize: 17),
        ),
      ),
      body: _bookingId != null
          ? Center(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Container(
                  padding: const EdgeInsets.all(24),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(24),
                    border: Border.all(color: const Color(0xFFFFEDD5)),
                  ),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const CircleAvatar(
                        radius: 34,
                        backgroundColor: Color(0xFFFFEDD5),
                        child: Icon(Icons.check_circle_rounded, color: tealPrimary, size: 42),
                      ),
                      const SizedBox(height: 16),
                      const Text(
                        'Repair Booking Confirmed!',
                        style: TextStyle(fontSize: 20, fontWeight: FontWeight.w900),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        'Booking ID: $_bookingId\n$_selectedBrand ${_modelCtrl.text.trim()} • ₹$_totalPrice',
                        textAlign: TextAlign.center,
                        style: const TextStyle(color: Color(0xFF475569), fontSize: 14),
                      ),
                      const SizedBox(height: 20),
                      SizedBox(
                        width: double.infinity,
                        child: ElevatedButton(
                          style: ElevatedButton.styleFrom(
                            backgroundColor: tealPrimary,
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(vertical: 14),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                          ),
                          onPressed: () => Navigator.pop(context),
                          child: const Text('Back to Home', style: TextStyle(fontWeight: FontWeight.w800)),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            )
          : Column(
              children: [
                Container(
                  color: Colors.white,
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                  child: Row(
                    children: [
                      _stepPill(0, '1. Cat'),
                      const SizedBox(width: 4),
                      _stepPill(1, '2. Brand'),
                      const SizedBox(width: 4),
                      _stepPill(2, '3. Model'),
                      const SizedBox(width: 4),
                      _stepPill(3, '4. Issue'),
                      const SizedBox(width: 4),
                      _stepPill(4, '5. Book'),
                    ],
                  ),
                ),
                Expanded(
                  child: SingleChildScrollView(
                    padding: const EdgeInsets.all(16),
                    child: _step == 0
                        ? _buildCategoryStep(tealPrimary)
                        : _step == 1
                            ? _buildBrandStep(tealPrimary)
                            : _step == 2
                                ? _buildModelStep(tealPrimary)
                                : _step == 3
                                    ? _buildIssuesStep(tealPrimary)
                                    : _buildBookingStep(tealPrimary),
                  ),
                ),
              ],
            ),
    );
  }

  Widget _stepPill(int idx, String label) {
    final active = _step == idx;
    final done = _step > idx;
    return Expanded(
      child: InkWell(
        onTap: done ? () => setState(() => _step = idx) : null,
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 8),
          decoration: BoxDecoration(
            color: active
                ? const Color(0xFFEA580C)
                : done
                    ? const Color(0xFFFFF7ED)
                    : const Color(0xFFF1F5F9),
            borderRadius: BorderRadius.circular(10),
          ),
          alignment: Alignment.center,
          child: Text(
            label,
            style: TextStyle(
              fontSize: 11,
              fontWeight: FontWeight.w800,
              color: active
                  ? Colors.white
                  : done
                      ? const Color(0xFFC2410C)
                      : const Color(0xFF64748B),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildCategoryStep(Color accent) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('1. Select Device Category', style: TextStyle(fontWeight: FontWeight.w900, fontSize: 17)),
        const SizedBox(height: 4),
        const Text('Choose the type of device you want repaired.', style: TextStyle(color: Color(0xFF64748B), fontSize: 13)),
        const SizedBox(height: 16),
        GridView.count(
          crossAxisCount: 2,
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          mainAxisSpacing: 12,
          crossAxisSpacing: 12,
          childAspectRatio: 1.35,
          children: _brandsByCategory.keys.map((cat) {
            final selected = _selectedCategory == cat;
            final icon = cat == 'Laptops'
                ? Icons.laptop_mac_rounded
                : cat == 'Tablets'
                    ? Icons.tablet_mac_rounded
                    : cat == 'Cameras'
                        ? Icons.camera_alt_rounded
                        : Icons.smartphone_rounded;
            return InkWell(
              onTap: () {
                setState(() {
                  _selectedCategory = cat;
                  _selectedBrand = (_brandsByCategory[cat] ?? ['Apple']).first;
                  _step = 1;
                });
              },
              borderRadius: BorderRadius.circular(16),
              child: Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: selected ? const Color(0xFFFFF7ED) : Colors.white,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(
                    color: selected ? accent : const Color(0xFFE2E8F0),
                    width: selected ? 2 : 1,
                  ),
                ),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(icon, size: 32, color: selected ? accent : const Color(0xFF0B2545)),
                    const SizedBox(height: 8),
                    Text(cat, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
                  ],
                ),
              ),
            );
          }).toList(),
        ),
      ],
    );
  }

  Widget _buildBrandStep(Color accent) {
    final brands = _brandsByCategory[_selectedCategory] ?? [];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text('2. Select $_selectedCategory Brand', style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 17)),
            TextButton(
              onPressed: () => setState(() => _step = 0),
              child: const Text('Change Category'),
            ),
          ],
        ),
        const SizedBox(height: 12),
        Wrap(
          spacing: 10,
          runSpacing: 10,
          children: brands.map((b) {
            final selected = _selectedBrand == b;
            return ChoiceChip(
              label: Text(b, style: TextStyle(fontWeight: FontWeight.w700, color: selected ? accent : const Color(0xFF0B2545))),
              selected: selected,
              selectedColor: accent.withValues(alpha: 0.16),
              onSelected: (_) {
                setState(() {
                  _selectedBrand = b;
                  final firstModel = (_popularModels[b] ?? []).isNotEmpty ? _popularModels[b]!.first : '';
                  if (firstModel.isNotEmpty) _modelCtrl.text = firstModel;
                  _step = 2;
                });
              },
            );
          }).toList(),
        ),
      ],
    );
  }

  Widget _buildModelStep(Color accent) {
    final models = _popularModels[_selectedBrand] ?? [];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text('3. Select $_selectedBrand Model', style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 17)),
            TextButton(
              onPressed: () => setState(() => _step = 1),
              child: const Text('Change Brand'),
            ),
          ],
        ),
        const SizedBox(height: 12),
        if (models.isNotEmpty)
          Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: Wrap(
              spacing: 8,
              runSpacing: 8,
              children: models.map((m) {
                return ActionChip(
                  label: Text(m, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
                  onPressed: () {
                    setState(() {
                      _modelCtrl.text = m;
                      _step = 3;
                    });
                  },
                );
              }).toList(),
            ),
          ),
        TextField(
          controller: _modelCtrl,
          decoration: InputDecoration(
            hintText: 'Enter exact model (e.g. iPhone 15 Pro)',
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
          ),
        ),
        const SizedBox(height: 22),
        SizedBox(
          width: double.infinity,
          child: ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: accent,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 15),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
            ),
            onPressed: () => setState(() => _step = 3),
            child: const Text('Select Issues →', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 15)),
          ),
        ),
      ],
    );
  }

  Widget _buildIssuesStep(Color teal) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Select Issues for $_selectedBrand ${_modelCtrl.text.trim()}',
          style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15),
        ),
        const SizedBox(height: 4),
        const Text(
          '10% combo discount applied automatically when selecting 2+ issues.',
          style: TextStyle(color: Color(0xFF64748B), fontSize: 12),
        ),
        const SizedBox(height: 12),
        ..._kRepairIssues.map((issue) {
          final selected = _selectedIssues.contains(issue.id);
          return Container(
            margin: const EdgeInsets.only(bottom: 10),
            decoration: BoxDecoration(
              color: selected ? const Color(0xFFF0FDFA) : Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: selected ? teal : const Color(0xFFE2E8F0),
                width: selected ? 1.8 : 1,
              ),
            ),
            child: ListTile(
              onTap: () {
                setState(() {
                  if (selected) {
                    _selectedIssues.remove(issue.id);
                  } else {
                    _selectedIssues.add(issue.id);
                  }
                });
              },
              leading: CircleAvatar(
                backgroundColor: issue.color.withValues(alpha: 0.12),
                child: Icon(issue.icon, color: issue.color, size: 20),
              ),
              title: Text(issue.title, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
              subtitle: Text('${issue.subtitle} • ${issue.duration}', style: const TextStyle(fontSize: 12)),
              trailing: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text('₹${issue.price}', style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 14)),
                  Icon(
                    selected ? Icons.check_circle_rounded : Icons.radio_button_unchecked_rounded,
                    color: selected ? teal : const Color(0xFF94A3B8),
                    size: 18,
                  ),
                ],
              ),
            ),
          );
        }),
        const SizedBox(height: 14),
        SizedBox(
          width: double.infinity,
          child: ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: teal,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 15),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
            ),
            onPressed: _selectedIssues.isEmpty ? null : () => setState(() => _step = 4),
            child: Text(
              'Continue • Estimate ₹$_totalPrice',
              style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15),
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildBookingStep(Color teal) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('Doorstep Visit Details', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
        const SizedBox(height: 12),
        TextField(
          controller: _nameCtrl,
          decoration: InputDecoration(
            labelText: 'Full Name',
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _phoneCtrl,
          keyboardType: TextInputType.phone,
          decoration: InputDecoration(
            labelText: 'Mobile Number',
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _addressCtrl,
          maxLines: 2,
          decoration: InputDecoration(
            labelText: 'Doorstep Address',
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
          ),
        ),
        const SizedBox(height: 12),
        DropdownButtonFormField<String>(
          initialValue: _timeSlot,
          decoration: InputDecoration(
            labelText: 'Preferred Time Slot',
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
          ),
          items: const [
            DropdownMenuItem(value: '10:00 AM - 01:00 PM', child: Text('10:00 AM - 01:00 PM')),
            DropdownMenuItem(value: '01:00 PM - 04:00 PM', child: Text('01:00 PM - 04:00 PM')),
            DropdownMenuItem(value: '04:00 PM - 07:00 PM', child: Text('04:00 PM - 07:00 PM')),
          ],
          onChanged: (v) {
            if (v != null) setState(() => _timeSlot = v);
          },
        ),
        const SizedBox(height: 20),
        SizedBox(
          width: double.infinity,
          child: ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: teal,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 15),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
            ),
            onPressed: _submitting ? null : _submitBooking,
            child: Text(
              _submitting ? 'Confirming...' : 'Confirm Repair Booking (₹$_totalPrice)',
              style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15),
            ),
          ),
        ),
      ],
    );
  }
}

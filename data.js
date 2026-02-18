// Sample Equipment Data
const sampleEquipment = [
    {
        id: 'eq_001',
        name: 'Canon EOS R5',
        category: 'Camera',
        description: 'Professional mirrorless camera with 45MP full-frame sensor',
        price: 3500,
        priceUnit: 'per day',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
        available: true,
        specs: ['45MP Full-Frame', '8K Video', 'Dual Card Slots']
    },
    {
        id: 'eq_002',
        name: 'Sony A7 IV',
        category: 'Camera',
        description: 'Versatile full-frame camera for photo and video',
        price: 3000,
        priceUnit: 'per day',
        image: 'https://images.unsplash.com/photo-1516724562728-afc824a36e84?w=800&q=80',
        available: true,
        specs: ['33MP Full-Frame', '4K 60fps', 'In-Body Stabilization']
    },
    {
        id: 'eq_003',
        name: 'Nikon Z9',
        category: 'Camera',
        description: 'Flagship mirrorless camera for professionals',
        price: 4500,
        priceUnit: 'per day',
        image: 'https://images.unsplash.com/photo-1564466019553-3b5553716638?w=800&q=80',
        available: true,
        specs: ['45.7MP Stacked Sensor', '8K 30fps', 'No Blackout EVF']
    },
    {
        id: 'eq_004',
        name: 'Canon RF 24-70mm f/2.8',
        category: 'Lens',
        description: 'Professional standard zoom lens',
        price: 1200,
        priceUnit: 'per day',
        image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=800&q=80',
        available: true,
        specs: ['f/2.8 Aperture', 'Weather Sealed', 'Image Stabilization']
    },
    {
        id: 'eq_005',
        name: 'Sony FE 70-200mm f/2.8',
        category: 'Lens',
        description: 'Professional telephoto zoom lens',
        price: 1500,
        priceUnit: 'per day',
        image: 'https://images.unsplash.com/photo-1620217036465-27878d227b40?w=800&q=80',
        available: true,
        specs: ['f/2.8 Constant Aperture', 'Fast AF', 'Optical Stabilization']
    },
    {
        id: 'eq_006',
        name: 'DJI Ronin RS3',
        category: 'Gimbal',
        description: 'Professional camera stabilizer',
        price: 2000,
        priceUnit: 'per day',
        image: 'https://images.unsplash.com/photo-1588483977959-badc9893d432?w=800&q=80',
        available: true,
        specs: ['3-Axis Stabilization', '4.5kg Payload', 'Automated Modes']
    },
    {
        id: 'eq_007',
        name: 'Godox AD600Pro',
        category: 'Lighting',
        description: 'Portable studio flash',
        price: 1000,
        priceUnit: 'per day',
        image: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?w=800&q=80',
        available: true,
        specs: ['600Ws Power', 'TTL Support', 'High-Speed Sync']
    },
    {
        id: 'eq_008',
        name: 'Manfrotto MT055',
        category: 'Tripod',
        description: 'Professional aluminum tripod',
        price: 800,
        priceUnit: 'per day',
        image: 'https://images.unsplash.com/photo-1473181488821-2d23949a045a?w=800&q=80',
        available: true,
        specs: ['Max Height 170cm', '9kg Load Capacity', 'Quick Release']
    }
];

// Initialize equipment data
function initEquipment() {
    // Versioning to force update
    const CURRENT_VERSION = 'v2';

    if (!localStorage.getItem('equipment') || localStorage.getItem('dataVersion') !== CURRENT_VERSION) {
        localStorage.setItem('equipment', JSON.stringify(sampleEquipment));
        localStorage.setItem('dataVersion', CURRENT_VERSION);
    }

    // Fallback check ensuring data is populated
    const stored = JSON.parse(localStorage.getItem('equipment') || '[]');
    if (stored.length === 0) {
        localStorage.setItem('equipment', JSON.stringify(sampleEquipment));
    }
}

// Get all equipment
function getAllEquipment() {
    return JSON.parse(localStorage.getItem('equipment') || '[]');
}

// Get equipment by ID
function getEquipmentById(id) {
    const equipment = getAllEquipment();
    return equipment.find(eq => eq.id === id);
}

// Add Equipment
function addEquipment(equipment) {
    const allEq = getAllEquipment();
    equipment.id = 'eq_' + Date.now();
    allEq.push(equipment);
    localStorage.setItem('equipment', JSON.stringify(allEq));
    return equipment;
}

// Update Equipment
function updateEquipment(id, updatedData) {
    const allEq = getAllEquipment();
    const index = allEq.findIndex(eq => eq.id === id);
    if (index !== -1) {
        allEq[index] = { ...allEq[index], ...updatedData };
        localStorage.setItem('equipment', JSON.stringify(allEq));
        return true;
    }
    return false;
}

// Delete Equipment
function deleteEquipment(id) {
    let allEq = getAllEquipment();
    const initialLength = allEq.length;
    allEq = allEq.filter(eq => eq.id !== id);
    if (allEq.length !== initialLength) {
        localStorage.setItem('equipment', JSON.stringify(allEq));
        return true;
    }
    return false;
}

// Search equipment
function searchEquipment(query, category = 'all') {
    const equipment = getAllEquipment();
    let filtered = equipment;

    if (category !== 'all') {
        filtered = filtered.filter(eq => eq.category.toLowerCase() === category.toLowerCase());
    }

    if (query) {
        filtered = filtered.filter(eq =>
            eq.name.toLowerCase().includes(query.toLowerCase()) ||
            eq.description.toLowerCase().includes(query.toLowerCase())
        );
    }

    return filtered;
}

// Wishlist Management
function addToWishlist(equipmentId) {
    const user = getCurrentUser();
    if (!user || user.role !== 'user') return false;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);

    if (userIndex !== -1) {
        if (!users[userIndex].wishlist) {
            users[userIndex].wishlist = [];
        }

        if (!users[userIndex].wishlist.includes(equipmentId)) {
            users[userIndex].wishlist.push(equipmentId);
            localStorage.setItem('users', JSON.stringify(users));
            return true;
        }
    }
    return false;
}

function removeFromWishlist(equipmentId) {
    const user = getCurrentUser();
    if (!user || user.role !== 'user') return false;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);

    if (userIndex !== -1 && users[userIndex].wishlist) {
        users[userIndex].wishlist = users[userIndex].wishlist.filter(id => id !== equipmentId);
        localStorage.setItem('users', JSON.stringify(users));
        return true;
    }
    return false;
}

function getWishlist() {
    const user = getCurrentUser();
    if (!user || user.role !== 'user') return [];

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const currentUser = users.find(u => u.id === user.id);

    if (currentUser && currentUser.wishlist) {
        return currentUser.wishlist.map(id => getEquipmentById(id)).filter(eq => eq);
    }
    return [];
}

function isInWishlist(equipmentId) {
    const user = getCurrentUser();
    if (!user || user.role !== 'user') return false;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const currentUser = users.find(u => u.id === user.id);

    return currentUser && currentUser.wishlist && currentUser.wishlist.includes(equipmentId);
}

// Order Management
function createOrder(orderData) {
    const user = getCurrentUser();
    if (!user || user.role !== 'user') return { success: false, message: 'User not logged in' };

    const orders = JSON.parse(localStorage.getItem('orders') || '[]');

    const newOrder = {
        id: 'order_' + Date.now(),
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        equipmentId: orderData.equipmentId,
        equipmentName: orderData.equipmentName,
        startDate: orderData.startDate,
        endDate: orderData.endDate,
        totalPrice: orderData.totalPrice,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));

    return { success: true, order: newOrder };
}

function getAllOrders() {
    return JSON.parse(localStorage.getItem('orders') || '[]');
}

function getUserOrders() {
    const user = getCurrentUser();
    if (!user || user.role !== 'user') return [];

    const orders = getAllOrders();
    return orders.filter(order => order.userId === user.id);
}

function updateOrderStatus(orderId, status) {
    const orders = getAllOrders();
    const orderIndex = orders.findIndex(o => o.id === orderId);

    if (orderIndex !== -1) {
        orders[orderIndex].status = status;
        orders[orderIndex].updatedAt = new Date().toISOString();
        localStorage.setItem('orders', JSON.stringify(orders));
        return true;
    }
    return false;
}

// Initialize data
initEquipment();

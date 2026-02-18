// Reusable UI Components

// Reusable UI Components

// Generate Sidebar Navigation
function generateSidebar(role, activePage) {
    const adminLinks = [
        { icon: '📊', text: 'Dashboard', href: '/admin/dashboard.html', page: 'dashboard' },
        { icon: '📦', text: 'Orders', href: '/admin/orders.html', page: 'orders' },
        { icon: '📷', text: 'Equipment', href: '/admin/equipment.html', page: 'equipment' },
        { icon: '👥', text: 'Users', href: '/admin/users.html', page: 'users' }
    ];

    const userLinks = [
        { icon: '🏠', text: 'Dashboard', href: '/user/dashboard.html', page: 'dashboard' },
        { icon: '📷', text: 'Equipment', href: '/user/equipment.html', page: 'equipment' },
        { icon: '📦', text: 'My Orders', href: '/user/orders.html', page: 'orders' },
        { icon: '❤️', text: 'Wishlist', href: '/user/wishlist.html', page: 'wishlist' },
        { icon: '👤', text: 'Profile', href: '/user/profile.html', page: 'profile' }
    ];

    const links = role === 'admin' ? adminLinks : userLinks;
    const user = getCurrentUser();

    return `
        <div class="sidebar border-r border-white/10 h-full flex flex-col justify-between">
            <div class="p-6">
                <a href="/" class="flex items-center gap-2 mb-8 group">
                    <span class="text-2xl animate-bounce">🎥</span>
                    <span class="font-display font-bold text-xl tracking-wider text-white group-hover:text-popcorn transition-colors">
                        CAMERA<span class="text-action">RENTAL</span>
                    </span>
                </a>
                <p class="text-gray-500 text-xs uppercase tracking-wider font-bold mb-4 px-2">${role === 'admin' ? 'Admin Panel' : 'User Portal'}</p>
            </div>
            
            <nav class="flex-1 px-4 space-y-2">
                ${links.map(link => `
                    <a href="${link.href}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${activePage === link.page ? 'bg-action text-white shadow-lg shadow-action/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}">
                        <span class="text-xl group-hover:scale-110 transition-transform">${link.icon}</span>
                        <span class="font-medium">${link.text}</span>
                    </a>
                `).join('')}
            </nav>
            
            <div class="p-6 mt-auto">
                <div class="glass-card rounded-xl p-4 mb-4 border border-white/5">
                    <div class="flex items-center gap-3 mb-3">
                        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-action to-popcorn flex items-center justify-center text-black font-bold text-lg">
                            ${(user.name || user.username).charAt(0).toUpperCase()}
                        </div>
                        <div class="overflow-hidden">
                            <p class="text-white text-sm font-bold truncate">${user.name || user.username}</p>
                            <p class="text-gray-500 text-xs truncate">${user.email}</p>
                        </div>
                    </div>
                </div>
                <button onclick="logout()" class="w-full bg-white/5 hover:bg-red-500/20 hover:text-red-500 text-gray-400 font-medium py-3 px-4 rounded-xl transition-all duration-300 border border-white/5 hover:border-red-500/50 flex items-center justify-center gap-2">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </button>
            </div>
        </div>
    `;
}

// Generate Equipment Card
function generateEquipmentCard(equipment, showWishlist = false, isAdmin = false) {
    const inWishlist = showWishlist ? isInWishlist(equipment.id) : false;

    // Use image if available, otherwise fallback (though we expect images now)
    const imageContent = equipment.image
        ? `<img src="${equipment.image}" alt="${equipment.name}" class="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">`
        : `<div class="text-6xl group-hover:scale-110 transition-transform duration-500">📷</div>`;

    return `
        <div class="glass-card equipment-card group fade-in flex flex-col h-full relative overflow-hidden">
            <div class="relative h-48 bg-cinema-medium flex items-center justify-center group-hover:bg-cinema-light transition-colors overflow-hidden">
                ${imageContent}
                
                ${showWishlist ? `
                    <button onclick="toggleWishlist('${equipment.id}')" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center hover:bg-action hover:text-white transition-all duration-300 z-20 ${inWishlist ? 'text-action' : ''}" id="wishlist-${equipment.id}">
                        ${inWishlist ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>'}
                    </button>
                ` : ''}

                <div class="equipment-card-overlay">
                    ${!isAdmin && equipment.available ? `
                        <button onclick="rentEquipment('${equipment.id}')" class="absolute right-0 top-1/2 -translate-y-1/2 bg-action text-white font-bold py-3 px-5 rounded-l-lg shadow-xl translate-x-full group-hover:translate-x-0 transition-transform duration-300 pointer-events-auto flex flex-col items-center justify-center leading-tight hover:bg-orange-600">
                            <span>Rent</span>
                            <span>Now</span>
                        </button>
                    ` : ''}
                </div>
            </div>

            ${isAdmin ? `
                <div class="absolute top-3 right-3 flex gap-2 z-20">
                    <button onclick="editEquipment('${equipment.id}')" class="w-8 h-8 rounded-full bg-blue-500/80 hover:bg-blue-600 text-white flex items-center justify-center backdrop-blur-sm transition-all shadow-lg" title="Edit">
                        <i class="fas fa-pen text-xs"></i>
                    </button>
                    <button onclick="deleteEquipmentConfirm('${equipment.id}')" class="w-8 h-8 rounded-full bg-red-500/80 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-sm transition-all shadow-lg" title="Delete">
                        <i class="fas fa-trash text-xs"></i>
                    </button>
                </div>
            ` : ''}
            
            <div class="p-5 flex-1 flex flex-col">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-lg font-bold text-white group-hover:text-popcorn transition-colors line-clamp-1">${equipment.name}</h3>
                    <span class="bg-white/10 text-gray-300 text-[10px] font-bold px-2 py-1 rounded border border-white/5 uppercase tracking-wider">${equipment.category}</span>
                </div>
                
                <p class="text-gray-400 text-sm mb-4 line-clamp-2 flex-1">${equipment.description}</p>
                
                <div class="mb-4 flex flex-wrap gap-1">
                    ${equipment.specs && equipment.specs.slice(0, 3).map(spec => `
                        <span class="inline-block bg-black/30 text-gray-500 text-[10px] px-2 py-1 rounded border border-white/5">${spec}</span>
                    `).join('')}
                </div>
                
                <div class="flex items-center justify-between pt-4 border-t border-white/10 mt-auto">
                    <div>
                        <span class="text-xl font-bold text-popcorn">₹${equipment.price}</span>
                        <span class="text-gray-600 text-xs">/${equipment.priceUnit}</span>
                    </div>
                    ${equipment.available ?
            '<span class="text-[10px] text-green-400 flex items-center gap-1 bg-green-400/5 px-2 py-1 rounded border border-green-400/20"><i class="fas fa-circle text-[8px]"></i> Available</span>' :
            '<span class="text-[10px] text-red-400 flex items-center gap-1 bg-red-400/5 px-2 py-1 rounded border border-red-400/20"><i class="fas fa-circle text-[8px]"></i> Unavailable</span>'
        }
                </div>
            </div>
        </div>
    `;
}

// Generate Order Card
function generateOrderCard(order, isAdmin = false) {
    const statusConfig = {
        pending: { color: 'yellow', icon: 'clock' },
        confirmed: { color: 'blue', icon: 'check-circle' },
        rented: { color: 'orange', icon: 'camera' },
        completed: { color: 'green', icon: 'flag-checkered' },
        cancelled: { color: 'red', icon: 'ban' }
    };

    const config = statusConfig[order.status] || statusConfig.pending;
    const date = new Date(order.createdAt);

    return `
        <div class="glass-card p-6 rounded-xl fade-in border-l-4 border-${config.color}-500 mb-4">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div>
                    <div class="flex items-center gap-3 mb-1">
                        <h3 class="text-lg font-bold text-white">Order #${order.id.slice(-8)}</h3>
                        <span class="bg-${config.color}-500/10 text-${config.color}-500 text-xs font-bold px-2 py-1 rounded border border-${config.color}-500/20 uppercase flex items-center gap-1">
                            <i class="fas fa-${config.icon}"></i> ${order.status}
                        </span>
                    </div>
                    <p class="text-sm text-gray-500"><i class="far fa-calendar-alt mr-1"></i> ${date.toLocaleDateString()} at ${date.toLocaleTimeString()}</p>
                </div>
                <div class="text-right">
                    <span class="text-2xl font-bold text-popcorn">₹${order.totalPrice}</span>
                </div>
            </div>
            
            <div class="bg-black/20 rounded-lg p-4 mb-4 border border-white/5">
                <div class="flex items-center gap-3">
                    <div class="w-12 h-12 bg-cinema-medium rounded-lg flex items-center justify-center text-2xl">
                        📷
                    </div>
                    <div>
                        <p class="font-bold text-gray-200">${order.equipmentName}</p>
                        <p class="text-sm text-gray-500">Rental Period: ${order.startDate} to ${order.endDate}</p>
                    </div>
                </div>
                
                ${isAdmin ? `
                <div class="mt-3 pt-3 border-t border-white/5 flex items-center gap-3">
                     <div class="w-8 h-8 rounded-full bg-gradient-to-br from-action to-popcorn flex items-center justify-center text-black font-bold text-xs">
                        ${order.userName.charAt(0)}
                    </div>
                    <div>
                        <p class="text-sm text-white">${order.userName}</p>
                        <p class="text-xs text-gray-500">${order.userEmail}</p>
                    </div>
                </div>
                ` : ''}
            </div>
            
            ${isAdmin ? `
                <div class="flex justify-end gap-2 mt-2">
                    <select onchange="updateStatus('${order.id}', this.value)" class="bg-black/30 border border-white/10 text-white text-sm rounded-lg focus:ring-action focus:border-action block p-2.5">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="confirmed" ${order.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                        <option value="rented" ${order.status === 'rented' ? 'selected' : ''}>Rented (Active)</option>
                        <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </div>
            ` : ''}
        </div>
    `;
}

// Generate Stats Card
function generateStatsCard(icon, title, value, colorClassName = 'text-action') {
    // Extract color name if distinct color classes were passed (handling legacy calls)
    let textColorClass = colorClassName;
    if (colorClassName === 'orange') textColorClass = 'text-action';

    return `
        <div class="glass-card p-6 rounded-xl hover:bg-white/5 transition-colors duration-300">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-gray-400 text-sm font-medium mb-1 uppercase tracking-wider">${title}</p>
                    <h3 class="text-3xl font-bold text-white">${value}</h3>
                </div>
                <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-2xl ${textColorClass}">
                    ${icon}
                </div>
            </div>
        </div>
    `;
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    toast.className = `fixed top-6 right-6 px-6 py-4 rounded-xl text-white font-medium shadow-2xl z-[100] ${bgColor} flex items-center gap-3 animate-float`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        toast.style.transition = 'all 0.5s ease';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Modal
function showModal(title, content, onConfirm = null) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4';
    modal.innerHTML = `
        <div class="glass-card rounded-2xl p-8 max-w-md w-full border border-white/10 shadow-2xl transform scale-100 transition-all">
            <h3 class="text-2xl font-bold text-white mb-4 font-display">${title}</h3>
            <div class="mb-8 text-gray-300">${content}</div>
            <div class="flex justify-end gap-3">
                <button onclick="this.closest('.fixed').remove()" class="px-6 py-2 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors">Cancel</button>
                ${onConfirm ? '<button onclick="confirmModal()" class="btn-primary">Confirm</button>' : ''}
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    if (onConfirm) {
        window.confirmModal = () => {
            onConfirm();
            modal.remove();
        };
    }
}

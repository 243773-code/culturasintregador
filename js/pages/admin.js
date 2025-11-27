

// ===== DATOS DE NAVEGACIÓN =====
const navItems = [
    {
        name: 'Dashboard',
        path: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
    },
    {
        name: 'Usuario',
        path: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
    },
    {
        name: 'Pedidos',
        path: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z'
    },
    {
        name: 'Inventario',
        path: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'
    },
    {
        name: 'Empleados',
        path: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
    }
];


// ===== DATOS DE ESTADÍSTICAS =====
const stats = [
    {
        title: 'Ventas Totales',
        value: '3',
        path: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
    },
    {
        title: 'Usuarios',
        value: '5',
        path: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
    },
    {
        title: 'Ingresos',
        value: '$8K',
        path: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    },
    {
        title: '  ',
        value: '',
        path: ''
    }
];


// ===== DATOS DE USUARIOS =====
const users = [
    {
        name: 'Juan Pérez García',
        email: 'juan.perez@email.com',
        phone: '9611234567',
        registered: '15/03/2024',
        lastPurchase: '20/11/2024',
        active: true
    },
    {
        name: 'María González López',
        email: 'maria.gonzalez@email.com',
        phone: '9619876543',
        registered: '18/03/2024',
        lastPurchase: '18/11/2024',
        active: true
    },
    {
        name: 'Carlos Ramírez Soto',
        email: 'carlos.ramirez@email.com',
        phone: '9615551234',
        registered: '20/03/2024',
        lastPurchase: '15/11/2024',
        active: false
    },
    {
        name: 'Ana Martínez Cruz',
        email: 'ana.martinez@email.com',
        phone: '9617778899',
        registered: '22/03/2024',
        lastPurchase: '22/11/2024',
        active: true
    },
    {
        name: 'Luis Hernández Díaz',
        email: 'luis.hernandez@email.com',
        phone: '9614445566',
        registered: '25/03/2024',
        lastPurchase: '10/11/2024',
        active: true
    }
];


// ===== DATOS DE EMPLEADOS =====
const employees = [
    {
        name: 'Patricia Pérez',
        role: 'Admin',
        email: 'paty123@gmail.com',
        date: '10/01/2024',
        phone: '9675672431',
        avatar: 'https://ui-avatars.com/api/?name=Patricia+Perez&background=8B5CF6&color=fff'
    },
    {
        name: 'Roberto Sánchez',
        role: 'Empleado',
        email: 'roberto.s@gmail.com',
        date: '15/02/2024',
        phone: '9612345678',
        avatar: 'https://ui-avatars.com/api/?name=Roberto+Sanchez&background=3B82F6&color=fff'
    },
    {
        name: 'Laura Mendoza',
        role: 'Supervisor',
        email: 'laura.m@gmail.com',
        date: '20/03/2024',
        phone: '9619876543',
        avatar: 'https://ui-avatars.com/api/?name=Laura+Mendoza&background=10B981&color=fff'
    }
];


// ===== DATOS DE HISTORIAL DE PEDIDOS =====
const orderHistory = [
    {
        name: 'Huipil Bordado',
        price: '$850.00',
        delivery: '25/11/2024',
        image: 'https://via.placeholder.com/200x180/8B5CF6/FFFFFF?text=Huipil'
    },
    {
        name: 'Bolsa Artesanal',
        price: '$450.00',
        delivery: '20/11/2024',
        image: 'https://via.placeholder.com/200x180/3B82F6/FFFFFF?text=Bolsa'
    },
    {
        name: 'Rebozo de Seda',
        price: '$1,200.00',
        delivery: '18/11/2024',
        image: 'https://via.placeholder.com/200x180/10B981/FFFFFF?text=Rebozo'
    }
];


// ===== DATOS DE PRODUCTOS =====
let products = [
    {
        id: '676892',
        name: 'Huipil Tradicional Bordado a Mano',
        stock: 5,
        category: 'Textiles',
        price: 850,
        description: 'Huipil tradicional chiapaneco bordado a mano con diseños florales',
        image: 'https://via.placeholder.com/200x180/8B5CF6/FFFFFF?text=Huipil'
    },
    {
        id: '676893',
        name: 'Bolsa Artesanal de Palma',
        stock: 12,
        category: 'Accesorios',
        price: 450,
        description: 'Bolsa tejida a mano con palma natural',
        image: 'https://via.placeholder.com/200x180/3B82F6/FFFFFF?text=Bolsa'
    },
    {
        id: '676894',
        name: 'Rebozo de Seda Natural',
        stock: 8,
        category: 'Textiles',
        price: 1200,
        description: 'Rebozo elaborado con seda 100% natural',
        image: 'https://via.placeholder.com/200x180/10B981/FFFFFF?text=Rebozo'
    }
];


let currentEditingProductIndex = null;


// ===== DATOS DE PEDIDOS =====
const orders = [
    {
        id: 'SB845',
        orderId: 'ORD-2024-001',
        date: '20/11/2024',
        amount: '$850.00',
        name: 'Huipil Tradicional',
        status: 'green',
        image: 'https://via.placeholder.com/60x60/8B5CF6/FFFFFF?text=H',
        clientName: 'María González',
        phone: '9619876543',
        email: 'maria.gonzalez@email.com',
        street: 'Av. Central Norte 123',
        colony: 'Centro',
        postal: '29000',
        city: 'Tuxtla Gutiérrez',
        state: 'Chiapas',
        description: 'Casa azul con portón blanco, frente a la farmacia',
        orderStatus: 'Entregado',
        orderDate: '20/11/2024',
        deliveryDate: '25/11/2024',
        products: [
            { id: '01', name: 'Huipil Tradicional', category: 'Textiles', units: 1, price: '$850.00', subtotal: '$850.00' }
        ],
        subtotal: '$850.00',
        shipping: '$50.00',
        discount: '$0.00',
        total: '$900.00',
        shipper: 'Estafeta',
        trackingNumber: 'EST123456'
    },
    {
        id: 'SB846',
        orderId: 'ORD-2024-002',
        date: '21/11/2024',
        amount: '$450.00',
        name: 'Bolsa Artesanal',
        status: 'green',
        image: 'https://via.placeholder.com/60x60/3B82F6/FFFFFF?text=B',
        clientName: 'Juan Pérez',
        phone: '9611234567',
        email: 'juan.perez@email.com',
        street: 'Calle 5 de Mayo 456',
        colony: 'Guadalupe',
        postal: '29020',
        city: 'Tuxtla Gutiérrez',
        state: 'Chiapas',
        description: 'Edificio gris, departamento 3B',
        orderStatus: 'En camino',
        orderDate: '21/11/2024',
        deliveryDate: '26/11/2024',
        products: [
            { id: '02', name: 'Bolsa Artesanal', category: 'Accesorios', units: 1, price: '$450.00', subtotal: '$450.00' }
        ],
        subtotal: '$450.00',
        shipping: '$50.00',
        discount: '$0.00',
        total: '$500.00',
        shipper: 'DHL',
        trackingNumber: 'DHL789012'
    },
    {
        id: 'SB847',
        orderId: 'ORD-2024-003',
        date: '22/11/2024',
        amount: '$1,200.00',
        name: 'Rebozo de Seda',
        status: 'red',
        image: 'https://via.placeholder.com/60x60/10B981/FFFFFF?text=R',
        clientName: 'Ana Martínez',
        phone: '9617778899',
        email: 'ana.martinez@email.com',
        street: 'Boulevard Belisario Domínguez 789',
        colony: 'Las Palmas',
        postal: '29040',
        city: 'Tuxtla Gutiérrez',
        state: 'Chiapas',
        description: 'Casa esquina color rosa',
        orderStatus: 'Pendiente',
        orderDate: '22/11/2024',
        deliveryDate: '27/11/2024',
        products: [
            { id: '03', name: 'Rebozo de Seda', category: 'Textiles', units: 1, price: '$1,200.00', subtotal: '$1,200.00' }
        ],
        subtotal: '$1,200.00',
        shipping: '$50.00',
        discount: '$100.00',
        total: '$1,150.00',
        shipper: 'FedEx',
        trackingNumber: 'FDX345678'
    },
    {
        id: 'SB848',
        orderId: 'ORD-2024-004',
        date: '23/11/2024',
        amount: '$650.00',
        name: 'Set de Artesanías',
        status: 'gray',
        image: 'https://via.placeholder.com/60x60/F59E0B/FFFFFF?text=S',
        clientName: 'Carlos Ramírez',
        phone: '9615551234',
        email: 'carlos.ramirez@email.com',
        street: 'Calzada Emiliano Zapata 321',
        colony: 'Terán',
        postal: '29050',
        city: 'Tuxtla Gutiérrez',
        state: 'Chiapas',
        description: 'Local comercial con letrero verde',
        orderStatus: 'Cancelado',
        orderDate: '23/11/2024',
        deliveryDate: '-',
        products: [
            { id: '04', name: 'Bolsa Artesanal', category: 'Accesorios', units: 1, price: '$450.00', subtotal: '$450.00' },
            { id: '05', name: 'Pulsera Tejida', category: 'Accesorios', units: 2, price: '$100.00', subtotal: '$200.00' }
        ],
        subtotal: '$650.00',
        shipping: '$50.00',
        discount: '$0.00',
        total: '$700.00',
        shipper: '-',
        trackingNumber: '-'
    }
];


// ===== RENDERIZAR NAVEGACIÓN =====
const nav = document.getElementById('nav');
navItems.forEach((item, i) => {
    nav.innerHTML += `<button class="nav-item ${i === 0 ? 'active' : ''}" data-view="${item.name}">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${item.path}"/>
        </svg>
        <span>${item.name}</span>
    </button>`;
});


// ===== NAVEGACIÓN ACTIVA Y CAMBIO DE VISTA =====
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
       
        const view = this.getAttribute('data-view');
        const dashboardView = document.getElementById('dashboardView');
        const usersView = document.getElementById('usersView');
        const userDetailsView = document.getElementById('userDetailsView');
        const employeesView = document.getElementById('employeesView');
        const employeeDetailsView = document.getElementById('employeeDetailsView');
        const orderDetailsView = document.getElementById('orderDetailsView');
        const ordersView = document.getElementById('ordersView');
        const inventoryView = document.getElementById('inventoryView');
       
        // Ocultar todas las vistas
        dashboardView.style.display = 'none';
        usersView.style.display = 'none';
        userDetailsView.style.display = 'none';
        employeesView.style.display = 'none';
        employeeDetailsView.style.display = 'none';
        orderDetailsView.style.display = 'none';
        ordersView.style.display = 'none';
        inventoryView.style.display = 'none';
       
        // Mostrar vista correspondiente
        if (view === 'Usuario') {
            usersView.style.display = 'block';
            renderUsers();
        } else if (view === 'Empleados') {
            employeesView.style.display = 'block';
            renderEmployees();
        } else if (view === 'Pedidos') {
            ordersView.style.display = 'block';
            renderOrders();
        } else if (view === 'Inventario') {
            inventoryView.style.display = 'block';
            renderProducts();
        } else {
            dashboardView.style.display = 'block';
        }
    });
});


// ===== RENDERIZAR USUARIOS =====
function renderUsers() {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';
   
    users.forEach((user, index) => {
        const row = document.createElement('tr');
       
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.registered}</td>
            <td>${user.lastPurchase}</td>
            <td><div class="status-bar ${user.active ? 'active' : 'inactive'}"></div></td>
            <td>
                <button class="edit-btn" data-user-index="${index}">
                    <svg class="edit-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                    </svg>
                </button>
            </td>
        `;
       
        row.addEventListener('click', function(e) {
            if (!e.target.closest('.edit-btn')) {
                document.querySelectorAll('.users-table tbody tr').forEach(r => r.classList.remove('selected'));
                this.classList.add('selected');
            }
        });
       
        tbody.appendChild(row);
    });
   
    // Agregar event listeners a los botones de editar
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const userIndex = this.getAttribute('data-user-index');
            showUserDetails(userIndex);
        });
    });
}


// ===== MOSTRAR DETALLES DEL USUARIO =====
function showUserDetails(userIndex) {
    const user = users[userIndex];
   
    document.getElementById('usersView').style.display = 'none';
    document.getElementById('userDetailsView').style.display = 'block';
   
    document.getElementById('userName1').textContent = user.name;
    document.getElementById('userName2').textContent = user.email;
    document.getElementById('userAddress').textContent = 'Av. Central 123, Colonia Centro';
    document.getElementById('userState').textContent = 'Chiapas';
   
    renderOrderHistory();
}


// ===== RENDERIZAR HISTORIAL DE PEDIDOS =====
function renderOrderHistory() {
    const ordersGrid = document.getElementById('ordersGrid');
    ordersGrid.innerHTML = '';
   
    orderHistory.forEach((order, index) => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
       
        orderCard.innerHTML = `
            <img src="${order.image}" alt="${order.name}" class="order-image">
            <div class="order-info">
                <div class="order-name">${order.name}</div>
                <div class="order-price">${order.price}</div>
                <div class="order-delivery">Se entrega: ${order.delivery}</div>
            </div>
        `;
       
        orderCard.addEventListener('click', function() {
            if (index < orders.length) {
                showOrderDetailsFromHistory(index);
            }
        });
       
        ordersGrid.appendChild(orderCard);
    });
}


// ===== BOTÓN VOLVER A USUARIOS =====
document.getElementById('backToUsers').addEventListener('click', function() {
    document.getElementById('userDetailsView').style.display = 'none';
    document.getElementById('usersView').style.display = 'block';
});


// ===== BÚSQUEDA DE USUARIOS =====
document.getElementById('usersSearch').addEventListener('input', function(e) {
    const query = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('.users-table tbody tr');
    let visibleCount = 0;
   
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(query)) {
            row.style.display = '';
            visibleCount++;
        } else {
            row.style.display = 'none';
        }
    });
   
    const searchInfo = document.getElementById('searchInfo');
    const resultsCount = document.getElementById('resultsCount');
   
    if (query) {
        resultsCount.textContent = visibleCount;
        searchInfo.style.display = 'block';
    } else {
        searchInfo.style.display = 'none';
    }
});


// ===== FILTROS DE USUARIOS =====
document.getElementById('filterBtn').addEventListener('click', function() {
    const filterMenu = document.getElementById('filterMenu');
    filterMenu.style.display = filterMenu.style.display === 'none' ? 'block' : 'none';
});


document.getElementById('filterAll').addEventListener('change', function() {
    if (this.checked) {
        document.getElementById('filterActive').checked = false;
        document.getElementById('filterInactive').checked = false;
    }
});


document.getElementById('filterActive').addEventListener('change', function() {
    if (this.checked) {
        document.getElementById('filterAll').checked = false;
    }
});


document.getElementById('filterInactive').addEventListener('change', function() {
    if (this.checked) {
        document.getElementById('filterAll').checked = false;
    }
});


document.getElementById('applyFilterBtn').addEventListener('click', function() {
    const filterAll = document.getElementById('filterAll').checked;
    const filterActive = document.getElementById('filterActive').checked;
    const filterInactive = document.getElementById('filterInactive').checked;
   
    const rows = document.querySelectorAll('.users-table tbody tr');
    let visibleCount = 0;
   
    rows.forEach(row => {
        const statusBar = row.querySelector('.status-bar');
        const isActive = statusBar.classList.contains('active');
       
        let showByStatus = false;
       
        if (filterAll) {
            showByStatus = true;
        } else if (filterActive && isActive) {
            showByStatus = true;
        } else if (filterInactive && !isActive) {
            showByStatus = true;
        } else if (!filterActive && !filterInactive) {
            showByStatus = true;
        }
       
        if (showByStatus) {
            row.style.display = '';
            visibleCount++;
        } else {
            row.style.display = 'none';
        }
    });
   
    const searchInfo = document.getElementById('searchInfo');
    const resultsCount = document.getElementById('resultsCount');
    resultsCount.textContent = visibleCount;
    searchInfo.style.display = 'block';
   
    document.getElementById('filterMenu').style.display = 'none';
});


document.getElementById('clearFilterBtn').addEventListener('click', function() {
    document.getElementById('filterAll').checked = true;
    document.getElementById('filterActive').checked = false;
    document.getElementById('filterInactive').checked = false;
    document.getElementById('filterRecent').checked = false;
    document.getElementById('filterMonth').checked = false;
   
    const rows = document.querySelectorAll('.users-table tbody tr');
    rows.forEach(row => {
        row.style.display = '';
    });
   
    document.getElementById('searchInfo').style.display = 'none';
    document.getElementById('filterMenu').style.display = 'none';
});


// ===== RENDERIZAR EMPLEADOS =====
function renderEmployees() {
    const tbody = document.getElementById('employeesTableBody');
    tbody.innerHTML = '';
   
    employees.forEach((employee, index) => {
        const row = document.createElement('tr');
       
        row.innerHTML = `
            <td>${employee.name}</td>
            <td>${employee.role}</td>
            <td>${employee.email}</td>
            <td>${employee.date}</td>
            <td>
                <button class="employee-edit-action-btn" data-employee-index="${index}">
                    Editar ⊙
                </button>
            </td>
            <td>
                <button class="employee-delete-btn" data-employee-index="${index}">
                    Eliminar 🗑
                </button>
            </td>
        `;
       
        tbody.appendChild(row);
    });
   
    document.querySelectorAll('.employee-edit-action-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const employeeIndex = this.getAttribute('data-employee-index');
            showEmployeeDetails(employeeIndex);
        });
    });
   
    document.querySelectorAll('.employee-delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const employeeIndex = this.getAttribute('data-employee-index');
            deleteEmployee(employeeIndex);
        });
    });
}


// ===== ELIMINAR EMPLEADO =====
function deleteEmployee(employeeIndex) {
    const employee = employees[employeeIndex];
    const confirmed = confirm(`¿Estás seguro de que deseas eliminar a ${employee.name}?`);
   
    if (confirmed) {
        employees.splice(employeeIndex, 1);
        renderEmployees();
    }
}


// ===== BÚSQUEDA DE EMPLEADOS =====
document.getElementById('employeesSearch').addEventListener('input', function(e) {
    const query = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('.employees-table tbody tr');
   
    rows.forEach(row => {
        const name = row.cells[0].textContent.toLowerCase();
        if (name.includes(query)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
});


// ===== MOSTRAR DETALLES DEL EMPLEADO =====
let currentEmployeeIndex = null;


function showEmployeeDetails(employeeIndex) {
    const employee = employees[employeeIndex];
   
    document.getElementById('employeesView').style.display = 'none';
    document.getElementById('employeeDetailsView').style.display = 'block';
   
    document.getElementById('employeeName').textContent = employee.name;
    document.getElementById('employeeContact').textContent = `${employee.role} - ${employee.email} - ${employee.phone}`;
    document.getElementById('employeeRoleValue').textContent = `${employee.role} (todos los permisos)`;
    document.getElementById('employeeAvatar').src = employee.avatar;
   
    currentEmployeeIndex = employeeIndex;
}


// ===== BOTÓN EDITAR EMPLEADO =====
document.getElementById('employeeEditBtn').addEventListener('click', function() {
    if (currentEmployeeIndex !== null) {
        const employee = employees[currentEmployeeIndex];
       
        document.getElementById('editEmployeeName').value = employee.name;
        document.getElementById('editEmployeeEmail').value = employee.email;
        document.getElementById('editEmployeePhone').value = employee.phone;
        document.getElementById('editEmployeeRole').value = employee.role;
        document.getElementById('editUploadPreview').src = employee.avatar;
        document.getElementById('editUploadPreview').style.display = 'block';
       
        document.getElementById('editEmployeeModal').style.display = 'flex';
    }
});


// ===== BOTÓN SUSPENDER CUENTA =====
document.getElementById('employeeSuspendBtn').addEventListener('click', function() {
    if (currentEmployeeIndex !== null) {
        const employee = employees[currentEmployeeIndex];
        const confirmed = confirm(`¿Estás seguro de que deseas suspender la cuenta de ${employee.name}?`);
       
        if (confirmed) {
            employees[currentEmployeeIndex].suspended = true;
            alert(`La cuenta de ${employee.name} ha sido suspendida.`);
           
            document.getElementById('employeeDetailsView').style.display = 'none';
            document.getElementById('employeesView').style.display = 'block';
            renderEmployees();
        }
    }
});


// ===== BOTÓN VOLVER A EMPLEADOS =====
document.getElementById('backToEmployees').addEventListener('click', function() {
    document.getElementById('employeeDetailsView').style.display = 'none';
    document.getElementById('employeesView').style.display = 'block';
});


// ===== MODAL NUEVO EMPLEADO =====
let uploadedImageUrl = '';


document.getElementById('newEmployeeBtn').addEventListener('click', function() {
    document.getElementById('newEmployeeModal').style.display = 'flex';
});


document.getElementById('modalCloseBtn').addEventListener('click', function() {
    closeModal();
});


document.getElementById('modalCancelBtn').addEventListener('click', function() {
    closeModal();
});


function closeModal() {
    document.getElementById('newEmployeeModal').style.display = 'none';
    clearModalForm();
}


function clearModalForm() {
    document.getElementById('newEmployeeName').value = '';
    document.getElementById('newEmployeeEmail').value = '';
    document.getElementById('newEmployeePhone').value = '';
    document.getElementById('newEmployeePassword').value = '';
    document.getElementById('newEmployeePasswordConfirm').value = '';
    document.getElementById('newEmployeeRole').value = 'Admin';
    document.getElementById('uploadPreview').style.display = 'none';
    document.getElementById('uploadPlaceholder').style.display = 'flex';
    uploadedImageUrl = '';
}


// ===== UPLOAD IMAGE NUEVO EMPLEADO =====
document.getElementById('uploadPlaceholder').addEventListener('click', function() {
    document.getElementById('employeeImageInput').click();
});


document.getElementById('uploadPreview').addEventListener('click', function() {
    document.getElementById('employeeImageInput').click();
});


document.getElementById('employeeImageInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            uploadedImageUrl = event.target.result;
            document.getElementById('uploadPreview').src = uploadedImageUrl;
            document.getElementById('uploadPreview').style.display = 'block';
            document.getElementById('uploadPlaceholder').style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});


// ===== CREAR NUEVO EMPLEADO =====
document.getElementById('modalSubmitBtn').addEventListener('click', function() {
    const name = document.getElementById('newEmployeeName').value.trim();
    const email = document.getElementById('newEmployeeEmail').value.trim();
    const phone = document.getElementById('newEmployeePhone').value.trim();
    const password = document.getElementById('newEmployeePassword').value;
    const passwordConfirm = document.getElementById('newEmployeePasswordConfirm').value;
    const role = document.getElementById('newEmployeeRole').value;
   
    if (!name) {
        alert('Por favor ingresa el nombre completo');
        return;
    }
   
    if (!email) {
        alert('Por favor ingresa el email');
        return;
    }
   
    if (!phone) {
        alert('Por favor ingresa el teléfono');
        return;
    }
   
    if (!password) {
        alert('Por favor ingresa una contraseña');
        return;
    }
   
    if (password !== passwordConfirm) {
        alert('Las contraseñas no coinciden');
        return;
    }
   
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
   
    const newEmployee = {
        name: name,
        role: role,
        email: email,
        date: formattedDate,
        avatar: uploadedImageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=8B5CF6&color=fff`,
        phone: phone
    };
   
    employees.push(newEmployee);
    renderEmployees();
    closeModal();
   
    alert('Empleado creado exitosamente');
});


// ===== MODAL EDITAR EMPLEADO =====
let editedImageUrl = '';


document.getElementById('editModalCloseBtn').addEventListener('click', function() {
    closeEditModal();
});


document.getElementById('editModalCancelBtn').addEventListener('click', function() {
    closeEditModal();
});


function closeEditModal() {
    document.getElementById('editEmployeeModal').style.display = 'none';
    editedImageUrl = '';
}


document.getElementById('editUploadPreview').addEventListener('click', function() {
    document.getElementById('editEmployeeImageInput').click();
});


document.getElementById('editUploadPlaceholder').addEventListener('click', function() {
    document.getElementById('editEmployeeImageInput').click();
});


document.getElementById('editEmployeeImageInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            editedImageUrl = event.target.result;
            document.getElementById('editUploadPreview').src = editedImageUrl;
            document.getElementById('editUploadPreview').style.display = 'block';
            document.getElementById('editUploadPlaceholder').style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});


// ===== GUARDAR CAMBIOS EMPLEADO =====
document.getElementById('editModalSubmitBtn').addEventListener('click', function() {
    if (currentEmployeeIndex !== null) {
        const name = document.getElementById('editEmployeeName').value.trim();
        const email = document.getElementById('editEmployeeEmail').value.trim();
        const phone = document.getElementById('editEmployeePhone').value.trim();
        const role = document.getElementById('editEmployeeRole').value;
       
        if (!name) {
            alert('Por favor ingresa el nombre completo');
            return;
        }
       
        if (!email) {
            alert('Por favor ingresa el email');
            return;
        }
       
        if (!phone) {
            alert('Por favor ingresa el teléfono');
            return;
        }
       
        employees[currentEmployeeIndex].name = name;
        employees[currentEmployeeIndex].email = email;
        employees[currentEmployeeIndex].phone = phone;
        employees[currentEmployeeIndex].role = role;
       
        if (editedImageUrl) {
            employees[currentEmployeeIndex].avatar = editedImageUrl;
        }
       
        showEmployeeDetails(currentEmployeeIndex);
        closeEditModal();
       
        alert('Empleado actualizado exitosamente');
    }
});


// ===== RENDERIZAR ESTADÍSTICAS =====
stats.forEach(s => {
    document.getElementById('stats').innerHTML += `<div class="card">
        <div class="card-header">
            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${s.path}"/>
            </svg>
            <span class="card-title">${s.title}</span>
        </div>
        <div class="card-value">${s.value}</div>
    </div>`;
});


// ===== BÚSQUEDA =====
const search = document.getElementById('search');
const query = document.getElementById('query');
const results = document.getElementById('results');


search.addEventListener('input', e => {
    const q = e.target.value.trim();
    if (q) {
        query.textContent = q;
        results.classList.add('show');
    } else {
        results.classList.remove('show');
    }
});


// ===== GRÁFICOS =====
const line = document.getElementById('line');
new Chart(line, {
    type: 'line',
    data: {
        labels: ['1', '5', '10', '15', '20', '25', '30'],
        datasets: [{
            label: 'Ventas',
            data: [12, 19, 15, 25, 22, 30, 28],
            borderColor: '#8B5CF6',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            tension: 0.4,
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                title: { display: true, text: 'Ventas' }
            },
            x: {
                title: { display: true, text: 'Día del mes' }
            }
        }
    }
});


const bar = document.getElementById('bar');
new Chart(bar, {
    type: 'bar',
    data: {
        labels: ['Huipiles', 'Bolsas', 'Rebozos', 'Textiles', 'Accesorios'],
        datasets: [{
            label: 'Unidades vendidas',
            data: [45, 32, 28, 38, 52],
            backgroundColor: '#3B82F6'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: { beginAtZero: true }
        }
    }
});


const pie = document.getElementById('pie');
new Chart(pie, {
    type: 'pie',
    data: {
        labels: ['Textiles', 'Accesorios', 'Artesanías'],
        datasets: [{
            data: [45, 35, 20],
            backgroundColor: ['#8B5CF6', '#3B82F6', '#F59E0B'],
            borderWidth: 2,
            borderColor: '#fff'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom' }
        }
    }
});


// ===== RENDERIZAR PEDIDOS =====
function renderOrders() {
    const ordersContainer = document.getElementById('ordersListContainer');
    ordersContainer.innerHTML = '';
   
    orders.forEach((order, index) => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
       
        const statusClass = order.status === 'green' ? 'order-status-green' :
                           order.status === 'red' ? 'order-status-red' : 'order-status-gray';
       
        orderItem.innerHTML = `
            <img src="${order.image}" alt="${order.name}" class="order-item-image">
            <div class="order-item-text">${order.orderId}</div>
            <div class="order-item-text">${order.date}</div>
            <div class="order-item-text">${order.amount}</div>
            <div class="order-item-text">${order.name}</div>
            <div><span class="${statusClass}"></span></div>
            <button class="order-details-btn" data-order-index="${index}">ver detalles</button>
        `;
       
        ordersContainer.appendChild(orderItem);
    });
   
    document.querySelectorAll('.order-details-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const orderIndex = this.getAttribute('data-order-index');
            showOrderDetails(orderIndex);
        });
    });
}


// ===== MOSTRAR DETALLES DEL PEDIDO =====
function showOrderDetails(orderIndex) {
    const order = orders[orderIndex];
   
    document.getElementById('ordersView').style.display = 'none';
    document.getElementById('orderDetailsView').style.display = 'block';
   
    document.getElementById('orderDetailsSubtitle').textContent = `[Pedido No. ${order.id}] - [${order.clientName}]`;
    document.getElementById('orderStatusBadge').textContent = order.orderStatus;
    document.getElementById('orderDateBadge').textContent = order.orderDate;
    document.getElementById('orderDeliveryBadge').textContent = order.deliveryDate;
   
    document.getElementById('orderClient').textContent = order.clientName;
    document.getElementById('orderEmail').textContent = order.email;
    document.getElementById('orderColony').textContent = order.colony;
    document.getElementById('orderCity').textContent = order.city;
    document.getElementById('orderDescription').textContent = order.description;
    document.getElementById('orderPhone').textContent = order.phone;
    document.getElementById('orderStreet').textContent = order.street;
    document.getElementById('orderPostal').textContent = order.postal;
    document.getElementById('orderState').textContent = order.state;
   
    const orderSummaryBody = document.getElementById('orderSummaryBody');
    orderSummaryBody.innerHTML = '';
   
    order.products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.units}</td>
            <td>${product.price}</td>
            <td>${product.subtotal}</td>
        `;
        orderSummaryBody.appendChild(row);
    });
   
    document.getElementById('orderSubtotal').textContent = order.subtotal;
    document.getElementById('orderShipping').textContent = order.shipping;
    document.getElementById('orderDiscount').textContent = order.discount;
    document.getElementById('orderTotal').textContent = order.total;
   
    document.getElementById('orderShipper').textContent = order.shipper;
    document.getElementById('orderTrackingNumber').textContent = order.trackingNumber;
}


function showOrderDetailsFromHistory(orderIndex) {
    const order = orders[orderIndex];
   
    if (!order) {
        alert('Pedido no encontrado');
        return;
    }
   
    document.getElementById('userDetailsView').style.display = 'none';
    document.getElementById('orderDetailsView').style.display = 'block';
   
    showOrderDetails(orderIndex);
}


// ===== BOTÓN VOLVER DESDE DETALLES DE PEDIDO =====
document.getElementById('backToOrders').addEventListener('click', function() {
    document.getElementById('orderDetailsView').style.display = 'none';
    document.getElementById('ordersView').style.display = 'block';
});


// ===== RENDERIZAR PRODUCTOS =====
function renderProducts() {
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = '';
   
    products.forEach((product, index) => {
        const row = document.createElement('tr');
       
        row.innerHTML = `
            <td>${product.id}</td>
            <td>
                <div class="product-image-cell">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-name">${product.name}</div>
                </div>
            </td>
            <td>${product.stock}</td>
            <td>${product.category}</td>
            <td>$${product.price}</td>
            <td><span class="product-stock-badge">${product.stock > 0 ? 'Disponible' : 'Agotado'}</span></td>
            <td>
                <button class="product-edit-btn" data-product-index="${index}">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                    </svg>
                    Editar ✎
                </button>
            </td>
            <td>
                <button class="product-delete-btn" data-product-index="${index}">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                    Eliminar 🗑
                </button>
            </td>
        `;
       
        tbody.appendChild(row);
    });
   
    document.querySelectorAll('.product-edit-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productIndex = this.getAttribute('data-product-index');
            openEditProductModal(productIndex);
        });
    });
   
    document.querySelectorAll('.product-delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productIndex = this.getAttribute('data-product-index');
            deleteProduct(productIndex);
        });
    });
}


// ===== ELIMINAR PRODUCTO =====
function deleteProduct(productIndex) {
    const product = products[productIndex];
    const confirmed = confirm(`¿Estás seguro de que deseas eliminar el producto ${product.name}?`);
   
    if (confirmed) {
        products.splice(productIndex, 1);
        renderProducts();
    }
}


// ===== BOTÓN AÑADIR NUEVO PRODUCTO =====
document.getElementById('newProductBtn').addEventListener('click', function() {
    openNewProductModal();
});


// ===== ABRIR MODAL NUEVO PRODUCTO =====
function openNewProductModal() {
    currentEditingProductIndex = null;
    document.getElementById('productModalTitle').textContent = 'Añadir nuevo producto';
    document.getElementById('productName').value = '';
    document.getElementById('productCategory').value = '';
    document.getElementById('productStock').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productDescription').value = '';
    document.getElementById('productUploadPreview').style.display = 'none';
    document.getElementById('productUploadPlaceholder').style.display = 'flex';
    productImageUrl = '';
   
    document.getElementById('productModal').style.display = 'flex';
}


// ===== ABRIR MODAL EDITAR PRODUCTO =====
function openEditProductModal(productIndex) {
    currentEditingProductIndex = productIndex;
    const product = products[productIndex];
   
    document.getElementById('productModalTitle').textContent = 'Editar producto';
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productStock').value = product.stock;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productDescription').value = product.description || '';
   
    if (product.image) {
        document.getElementById('productUploadPreview').src = product.image;
        document.getElementById('productUploadPreview').style.display = 'block';
        document.getElementById('productUploadPlaceholder').style.display = 'none';
        productImageUrl = product.image;
    }
   
    document.getElementById('productModal').style.display = 'flex';
}


// ===== CERRAR MODAL PRODUCTO =====
function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    productImageUrl = '';
    currentEditingProductIndex = null;
}


document.getElementById('productModalCloseBtn').addEventListener('click', closeProductModal);
document.getElementById('productModalCancelBtn').addEventListener('click', closeProductModal);


// ===== UPLOAD IMAGE PRODUCTO =====
let productImageUrl = '';


document.getElementById('productUploadPlaceholder').addEventListener('click', function() {
    document.getElementById('productImageInput').click();
});


document.getElementById('productUploadPreview').addEventListener('click', function() {
    document.getElementById('productImageInput').click();
});


document.getElementById('productImageInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            productImageUrl = event.target.result;
            document.getElementById('productUploadPreview').src = productImageUrl;
            document.getElementById('productUploadPreview').style.display = 'block';
            document.getElementById('productUploadPlaceholder').style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});


// ===== GUARDAR PRODUCTO =====
document.getElementById('productModalSubmitBtn').addEventListener('click', async function(e) {
    e.preventDefault();

    const name = document.getElementById('productName').value.trim();
    const category = document.getElementById('productCategory').value.trim();
    const stock = parseInt(document.getElementById('productStock').value);
    const price = parseFloat(document.getElementById('productPrice').value);
    const description = document.getElementById('productDescription').value.trim();
   
    if (!name) {
        alert('Por favor ingresa el nombre del producto');
        return;
    }
   
    if (!category) {
        alert('Por favor ingresa la categoría');
        return;
    }
   
    if (isNaN(stock) || stock < 0) {
        alert('Por favor ingresa una cantidad válida');
        return;
    }
   
    if (isNaN(price) || price < 0) {
        alert('Por favor ingresa un precio válido');
        return;
    }
   
    if (currentEditingProductIndex !== null) {
        products[currentEditingProductIndex].name = name;
        products[currentEditingProductIndex].category = category;
        products[currentEditingProductIndex].stock = stock;
        products[currentEditingProductIndex].price = price;
        products[currentEditingProductIndex].description = description;
       
        if (productImageUrl) {
            products[currentEditingProductIndex].image = productImageUrl;
        }
       
        alert('Producto actualizado exitosamente');
    } else {
        const newProduct = {
            id: String(676894 + products.length),
            name: name,
            stock: stock,
            category: category,
            price: price,
            description: description,
            image: productImageUrl || `https://via.placeholder.com/200x180/8B5CF6/FFFFFF?text=${encodeURIComponent(name.substring(0, 3))}`
        };
       
        products.push(newProduct);
        

        alert('Producto creado exitosamente');
    }
   
    renderProducts();
    closeProductModal();
});


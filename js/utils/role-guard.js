
function requireRoleOnLoad(requiredRole) {
  document.addEventListener('DOMContentLoaded', function() {
    if (!AuthManager.requireRole(requiredRole)) {
      return;
    }
  });
}

function requireAnyRoleOnLoad(allowedRoles) {
  document.addEventListener('DOMContentLoaded', function() {
    if (!AuthManager.requireAnyRole(allowedRoles)) {
      return;
    }
  });
}

function executeIfRole(requiredRole, callback) {
  if (AuthManager.hasRole(requiredRole)) {
    callback();
  } else {
    showToast('No tienes permisos para realizar esta acción', 'error');
  }
}

function showForRole(elementId, requiredRole) {
  const element = document.getElementById(elementId);
  if (element) {
    if (AuthManager.hasRole(requiredRole)) {
      element.style.display = '';
    } else {
      element.style.display = 'none';
    }
  }
}

function showForAnyRole(elementId, allowedRoles) {
  const element = document.getElementById(elementId);
  if (element) {
    if (AuthManager.hasAnyRole(allowedRoles)) {
      element.style.display = '';
    } else {
      element.style.display = 'none';
    }
  }
}

function addRoleClass(elementId, role) {
  const element = document.getElementById(elementId);
  if (element) {
    element.classList.add(`role-${role}`);
  }
}

window.requireRoleOnLoad = requireRoleOnLoad;
window.requireAnyRoleOnLoad = requireAnyRoleOnLoad;
window.executeIfRole = executeIfRole;
window.showForRole = showForRole;
window.showForAnyRole = showForAnyRole;
window.addRoleClass = addRoleClass;

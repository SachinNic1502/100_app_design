import React from 'react';
import { Alert } from 'react-native';

export type UserRole = 'admin' | 'manager' | 'cashier' | 'staff' | 'viewer';

export interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'sales' | 'inventory' | 'reports' | 'settings' | 'employees' | 'customers';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  permissions: string[];
  status: 'active' | 'inactive' | 'suspended';
  lastLogin?: string;
  createdAt: string;
}

export interface RoleDefinition {
  role: UserRole;
  name: string;
  description: string;
  permissions: string[];
  level: number; // Higher number = more privileges
  canManageRoles: boolean;
  canManageUsers: boolean;
}

export class UserRoleManagementService {
  static readonly PERMISSIONS: Permission[] = [
    // Sales permissions
    { id: 'sales.create', name: 'Create Sales', description: 'Create new sales transactions', category: 'sales' },
    { id: 'sales.edit', name: 'Edit Sales', description: 'Edit existing sales transactions', category: 'sales' },
    { id: 'sales.delete', name: 'Delete Sales', description: 'Delete sales transactions', category: 'sales' },
    { id: 'sales.view', name: 'View Sales', description: 'View sales reports and transactions', category: 'sales' },
    { id: 'sales.refund', name: 'Process Refunds', description: 'Process refunds and returns', category: 'sales' },
    
    // Inventory permissions
    { id: 'inventory.add', name: 'Add Products', description: 'Add new products to inventory', category: 'inventory' },
    { id: 'inventory.edit', name: 'Edit Products', description: 'Edit product information', category: 'inventory' },
    { id: 'inventory.delete', name: 'Delete Products', description: 'Remove products from inventory', category: 'inventory' },
    { id: 'inventory.view', name: 'View Inventory', description: 'View inventory reports and stock levels', category: 'inventory' },
    { id: 'inventory.adjust', name: 'Adjust Stock', description: 'Adjust stock levels manually', category: 'inventory' },
    
    // Reports permissions
    { id: 'reports.view', name: 'View Reports', description: 'View all business reports', category: 'reports' },
    { id: 'reports.export', name: 'Export Reports', description: 'Export reports to various formats', category: 'reports' },
    { id: 'reports.advanced', name: 'Advanced Analytics', description: 'Access advanced analytics features', category: 'reports' },
    
    // Settings permissions
    { id: 'settings.view', name: 'View Settings', description: 'View application settings', category: 'settings' },
    { id: 'settings.edit', name: 'Edit Settings', description: 'Modify application settings', category: 'settings' },
    { id: 'settings.backup', name: 'Backup & Restore', description: 'Create and restore data backups', category: 'settings' },
    
    // Employee permissions
    { id: 'employees.view', name: 'View Employees', description: 'View employee information and reports', category: 'employees' },
    { id: 'employees.add', name: 'Add Employees', description: 'Add new employees to the system', category: 'employees' },
    { id: 'employees.edit', name: 'Edit Employees', description: 'Edit employee information', category: 'employees' },
    { id: 'employees.delete', name: 'Delete Employees', description: 'Remove employees from the system', category: 'employees' },
    { id: 'employees.attendance', name: 'Manage Attendance', description: 'Manage employee attendance and leave', category: 'employees' },
    
    // Customer permissions
    { id: 'customers.view', name: 'View Customers', description: 'View customer information and history', category: 'customers' },
    { id: 'customers.add', name: 'Add Customers', description: 'Add new customers to the system', category: 'customers' },
    { id: 'customers.edit', name: 'Edit Customers', description: 'Edit customer information', category: 'customers' },
    { id: 'customers.delete', name: 'Delete Customers', description: 'Remove customers from the system', category: 'customers' },
    { id: 'customers.credit', name: 'Manage Credit', description: 'Manage customer credit limits and balances', category: 'customers' },
  ];

  static readonly ROLE_DEFINITIONS: RoleDefinition[] = [
    {
      role: 'admin',
      name: 'Administrator',
      description: 'Full access to all system features and user management',
      permissions: this.PERMISSIONS.map(p => p.id),
      level: 5,
      canManageRoles: true,
      canManageUsers: true,
    },
    {
      role: 'manager',
      name: 'Manager',
      description: 'Can manage most business operations except user roles',
      permissions: [
        ...this.PERMISSIONS.filter(p => p.category !== 'settings' || p.id === 'settings.view').map(p => p.id),
        'employees.view', 'employees.attendance'
      ],
      level: 4,
      canManageRoles: false,
      canManageUsers: false,
    },
    {
      role: 'cashier',
      name: 'Cashier',
      description: 'Can handle sales transactions and basic customer management',
      permissions: [
        'sales.create', 'sales.view', 'sales.refund',
        'inventory.view',
        'reports.view',
        'customers.view', 'customers.add', 'customers.edit'
      ],
      level: 3,
      canManageRoles: false,
      canManageUsers: false,
    },
    {
      role: 'staff',
      name: 'Staff',
      description: 'Limited access for basic operations',
      permissions: [
        'sales.view',
        'inventory.view',
        'customers.view'
      ],
      level: 2,
      canManageRoles: false,
      canManageUsers: false,
    },
    {
      role: 'viewer',
      name: 'Viewer',
      description: 'Read-only access to reports and basic information',
      permissions: [
        'sales.view',
        'inventory.view',
        'reports.view',
        'customers.view'
      ],
      level: 1,
      canManageRoles: false,
      canManageUsers: false,
    },
  ];

  static getRoleDefinition = (role: UserRole): RoleDefinition | undefined => {
    return this.ROLE_DEFINITIONS.find(r => r.role === role);
  };

  static getPermission = (permissionId: string): Permission | undefined => {
    return this.PERMISSIONS.find(p => p.id === permissionId);
  };

  static hasPermission = (user: User, permissionId: string): boolean => {
    return user.permissions.includes(permissionId);
  };

  static hasAnyPermission = (user: User, permissionIds: string[]): boolean => {
    return permissionIds.some(id => user.permissions.includes(id));
  };

  static hasAllPermissions = (user: User, permissionIds: string[]): boolean => {
    return permissionIds.every(id => user.permissions.includes(id));
  };

  static canManageRole = (manager: User, targetRole: UserRole): boolean => {
    const managerRole = this.getRoleDefinition(manager.role);
    const targetRoleDef = this.getRoleDefinition(targetRole);
    
    if (!managerRole || !targetRoleDef) return false;
    
    // Admin can manage any role
    if (manager.role === 'admin') return true;
    
    // Others can only manage roles with lower level
    return managerRole.level > targetRoleDef.level && managerRole.canManageRoles;
  };

  static canManageUser = (manager: User, targetUser: User): boolean => {
    const managerRole = this.getRoleDefinition(manager.role);
    
    if (!managerRole) return false;
    
    // Admin can manage any user
    if (manager.role === 'admin') return true;
    
    // Others can only manage users with lower role level
    const targetRoleDef = this.getRoleDefinition(targetUser.role);
    if (!targetRoleDef) return false;
    
    return managerRole.level > targetRoleDef.level && managerRole.canManageUsers;
  };

  static getPermissionsByCategory = (category: Permission['category']): Permission[] => {
    return this.PERMISSIONS.filter(p => p.category === category);
  };

  static upgradeUserRole = (user: User, newRole: UserRole): User => {
    const roleDef = this.getRoleDefinition(newRole);
    if (!roleDef) return user;
    
    return {
      ...user,
      role: newRole,
      permissions: roleDef.permissions
    };
  };

  static addPermissionToUser = (user: User, permissionId: string): User => {
    if (user.permissions.includes(permissionId)) return user;
    
    return {
      ...user,
      permissions: [...user.permissions, permissionId]
    };
  };

  static removePermissionFromUser = (user: User, permissionId: string): User => {
    return {
      ...user,
      permissions: user.permissions.filter(p => p !== permissionId)
    };
  };

  static validateUserPermissions = (user: User): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    const roleDef = this.getRoleDefinition(user.role);
    
    if (!roleDef) {
      errors.push(`Invalid role: ${user.role}`);
      return { isValid: false, errors };
    }
    
    // Check if user has all required permissions for their role
    const missingPermissions = roleDef.permissions.filter(
      required => !user.permissions.includes(required)
    );
    
    if (missingPermissions.length > 0) {
      errors.push(`Missing required permissions: ${missingPermissions.join(', ')}`);
    }
    
    // Check if user has extra permissions not allowed for their role
    const extraPermissions = user.permissions.filter(
      permission => !roleDef.permissions.includes(permission)
    );
    
    if (extraPermissions.length > 0) {
      errors.push(`Extra permissions not allowed for role: ${extraPermissions.join(', ')}`);
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  };

  // Mock user data for demo
  static getMockUsers = (): User[] => [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@cashcalc.com',
      phone: '+91 98765 43210',
      role: 'admin',
      permissions: this.ROLE_DEFINITIONS.find(r => r.role === 'admin')?.permissions || [],
      status: 'active',
      lastLogin: '2024-01-15T10:30:00.000Z',
      createdAt: '2023-01-01T00:00:00.000Z'
    },
    {
      id: '2',
      name: 'Manager User',
      email: 'manager@cashcalc.com',
      phone: '+91 87654 32109',
      role: 'manager',
      permissions: this.ROLE_DEFINITIONS.find(r => r.role === 'manager')?.permissions || [],
      status: 'active',
      lastLogin: '2024-01-15T09:15:00.000Z',
      createdAt: '2023-02-15T00:00:00.000Z'
    },
    {
      id: '3',
      name: 'Cashier User',
      email: 'cashier@cashcalc.com',
      phone: '+91 76543 21098',
      role: 'cashier',
      permissions: this.ROLE_DEFINITIONS.find(r => r.role === 'cashier')?.permissions || [],
      status: 'active',
      lastLogin: '2024-01-14T16:45:00.000Z',
      createdAt: '2023-03-20T00:00:00.000Z'
    },
    {
      id: '4',
      name: 'Staff User',
      email: 'staff@cashcalc.com',
      phone: '+91 65432 10987',
      role: 'staff',
      permissions: this.ROLE_DEFINITIONS.find(r => r.role === 'staff')?.permissions || [],
      status: 'active',
      lastLogin: '2024-01-13T14:20:00.000Z',
      createdAt: '2023-04-10T00:00:00.000Z'
    },
    {
      id: '5',
      name: 'Viewer User',
      email: 'viewer@cashcalc.com',
      phone: '+91 54321 09876',
      role: 'viewer',
      permissions: this.ROLE_DEFINITIONS.find(r => r.role === 'viewer')?.permissions || [],
      status: 'inactive',
      lastLogin: '2024-01-10T11:30:00.000Z',
      createdAt: '2023-05-15T00:00:00.000Z'
    }
  ];
}

// React Hook for user role management
export const useUserRoleManagement = () => {
  const checkPermission = (user: User, permissionId: string): boolean => {
    return UserRoleManagementService.hasPermission(user, permissionId);
  };

  const checkPermissions = (user: User, permissionIds: string[]): boolean => {
    return UserRoleManagementService.hasAllPermissions(user, permissionIds);
  };

  const canManageUser = (manager: User, targetUser: User): boolean => {
    return UserRoleManagementService.canManageUser(manager, targetUser);
  };

  const canManageRole = (manager: User, targetRole: UserRole): boolean => {
    return UserRoleManagementService.canManageRole(manager, targetRole);
  };

  const upgradeUserRole = (user: User, newRole: UserRole): User => {
    return UserRoleManagementService.upgradeUserRole(user, newRole);
  };

  const getRoleDefinition = (role: UserRole): RoleDefinition | undefined => {
    return UserRoleManagementService.getRoleDefinition(role);
  };

  const getPermissionsByCategory = (category: Permission['category']): Permission[] => {
    return UserRoleManagementService.getPermissionsByCategory(category);
  };

  const validateUserPermissions = (user: User): { isValid: boolean; errors: string[] } => {
    return UserRoleManagementService.validateUserPermissions(user);
  };

  return {
    checkPermission,
    checkPermissions,
    canManageUser,
    canManageRole,
    upgradeUserRole,
    getRoleDefinition,
    getPermissionsByCategory,
    validateUserPermissions,
    // Static data
    PERMISSIONS: UserRoleManagementService.PERMISSIONS,
    ROLE_DEFINITIONS: UserRoleManagementService.ROLE_DEFINITIONS,
    getMockUsers: UserRoleManagementService.getMockUsers,
  };
};

/**
 * Ekstrak role sebagai string dari berbagai format
 */
export const getRoleString = (role) => {
    if (!role) return 'user';
    if (typeof role === 'string') return role;
    if (typeof role === 'object' && role !== null) {
        return role.display_name || role.name || 'user';
    }
    return 'user';
};

// level 3 :triển khai cách phân quyền thứ ba, cách cuối cùng và cũng là khó nhất, đó là một user sẽ bắt đầu có nhiều quyền hạn cũng như các roles có thể kế thừa lại lẫn nhau. Giải thích thêm về từ khóa:
// Group Roles: Một user có thể có nhiều vai trò (roles).
// Hierarchical RBAC: Phân cấp - Một vai trò có thể kế thừa lại từ vai trò khác.

export const MOCK_ROLE_LEVEL_3 = [
    //client
    {
    id: 'role-client-sample-id-123456',
    name: 'client',
    permissions: [
        'create_support',
        'read_support',
        'update_support',
        'delete_support'
        ],
        inherits: [] //client k kế thừa bất kì cái gì từ role nào cả
    },
    //moderator
    {
    id: 'role-client-sample-id-234567',
    name: 'moderator',
    permissions: [
        // //support
        // 'create_support',
        // 'read_support',
        // 'update_support',
        // 'delete_support',
        //messages
        'create_messages',
        'read_messages',
        'update_messages',
        'delete_messages'
        ],
        inherits: ['client'] // moderator kế thừa lại permissions từ client
    },
    {
    id: 'role-client-sample-id-345689',
    name: 'admin',
    permissions: [
        // //support
        // 'create_support',
        // 'read_support',
        // 'update_support',
        // 'delete_support',
        // //messages
        // 'create_messages',
        // 'read_messages',
        // 'update_messages',
        // 'delete_messages',
        //admin-tools
        'create_admin-tools',
        'read_admin-tools',
        'update_admin-tools',
        'delete_admin-tools'
        ],
        inherits: ['client', 'moderator'] // admin kế thừa lại permissions từ client và moderator
    }
]
export const MOCK_USER_LEVEL_3 = {
   ID: 'vectordev-sample-id-123456789',
    EMAIL: 'vectordev@gmail.com',
    PASSWORD: 'vector8989@',
    //user lúc này có thể có nhiều roles, lưu ý nếu muốn dùng level 3 ở phía UI phần FE ở bộ RBAC FE cũng phải cập nhật cho chuẩn
    //vì ở phía RBAC FE đang xử lý theo cấu trúc mỗi user có 1 roles
    ROLES: ['client']
    // ROLES: ['moderator'],
    // ROLES: ['admin']
}

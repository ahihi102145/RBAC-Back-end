

// level 1 :Vẫn là câu chuyện một user gắn với một role duy nhất, nhưng chúng ta sẽ bắt đầu chia nhỏ các quyền - permisions dựa theo từng role.

export const MOCK_ROLE_LEVEL_2 = [
    {
    id: 'role-client-sample-id-123456',
    name: 'client',
    permissions: [
        'create_support',
        'read_support',
        'update_support',
        'delete_support'
        ]
    },
    {
    id: 'role-client-sample-id-123456',
    name: 'client',
    permissions: [
        'create_support',
        'read_support',
        'update_support',
        'delete_support'
        ]
    },
    {
    id: 'role-client-sample-id-234567',
    name: 'moderator',
    permissions: [
        //support
        'create_support',
        'read_support',
        'update_support',
        'delete_support',
        //messages
        'create_messages',
        'read_messages',
        'update_messages',
        'delete_messages'
        ]
    },
    {
    id: 'role-client-sample-id-345689',
    name: 'admin',
    permissions: [
        //support
        'create_support',
        'read_support',
        'update_support',
        'delete_support',
        //messages
        'create_messages',
        'read_messages',
        'update_messages',
        'delete_messages',
        //admin-tools
        'create_admin-tools',
        'read_admin-tools',
        'update_admin-tools',
        'delete_admin-tools'
        ]
    }
]
export const MOCK_USER_LEVEL_2 = {
   ID: 'vectordev-sample-id-123456789',
    EMAIL: 'vectordev@gmail.com',
    PASSWORD: 'vector8989@',
    ROLE: 'admin' // role name phai la unique và ăn đúng name
}

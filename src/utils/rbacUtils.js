//https://github.com/ahihi102145?tab=repositories

import { MOCK_ROLE_LEVEL_3 } from '~/models/mockDatabases-level3'


//lấy all quyền (permissions) của 1 role , bao gồm quyền kế thừa
export const getPermissionsFromRole = async (roleName) => {
    //thức tế bước này sẽ await vào DB bằng roles để lấy role từ db nên chứ func là async
    const role = MOCK_ROLE_LEVEL_3.find( i => i.name === roleName)
    // nếu role k tồn tại thì trả về mảng rỗng , nghĩa là role là user ko có quyền gì cả
    if (!role) return []
       //đối với các thao tác cần hiệu suất cao khi duyệt qua các phần tử thì dùng set object để tối ưu hiện năng xử lý (tìm kiếm/thêm/xóa) hơn xử lý array thông thường
       //vd : Array.includes() sẽ chậm : O(n) so với Set.has() có độ phức tạp O(1)

    let permissions = new Set(role.permissions)
    //xử lý kế thừa quyền nếu như role có tồn tại field inherits với database
    if ( Array.isArray(role.inherits) && role.inherits.length >0) {
        for (const inheritedRoleName of role.inherits) {
            //đệ quy lại chính func này để lấy toàn bộ quyền kế thừa của role hiện tại
            const inheritedPermission = await getPermissionsFromRole(inheritedRoleName)
            inheritedPermission.forEach(i => permissions.add(i))
        }
    }
    //trả về kết quả là 1 mảng các permissions nên sẽ dùng Array.from() vì permissions đang ở dạng Set object
    return Array.from(permissions)
}
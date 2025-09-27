
import { StatusCodes } from 'http-status-codes'
import { MOCK_ROLE_LEVEL_3 } from '~/models/mockDatabases-level3'
import { getPermissionsFromRole } from '~/utils/rbacUtils'

/*middleware level 3:
triển khai cách phân quyền thứ ba, cách cuối cùng và cũng là khó nhất, đó là một user sẽ bắt đầu có nhiều quyền hạn cũng như các roles có thể kế thừa lại lẫn nhau. Giải thích thêm về từ khóa:
Group Roles: Một user có thể có nhiều vai trò (roles).
Hierarchical RBAC: Phân cấp - Một vai trò có thể kế thừa lại từ vai trò khác.
nhận vào requiredPermission  là 1 mảng role được phép truy cập vào api
*/


const isValidPermission = (requiredPermission) => async (req, res, next) => {
    try {
       //b1 : phải hiểu được luồng : middleware RBAC sẽ luôn chạy sau authMiddleware, vì vậy đảm bảo jwt token phải hợp lệ và có dữ liệu decoded
    //    console.log(req.jwtDecoded);

       //b2:lấy roles của user trong dữ liệu payload decoded của jwt refreshTokenAPI
       // lưu ý vào từng loại dự án  , nếu sẵn sàng đánh đổi hiệu năng thì sẽ có những dự án truy cập vào database ở bước này để lấy full thông tin user(bao gồm  cả role) từ db ra sử dụng
       // với  th level 3 này thì roles sẽ là 1 mảng
       const userRoles = req.jwtDecoded.userRole

       //b3: kiểm tra role, user bắt buộc phải có ít nhất 1 role tùy theo dự án
       if (!Array.isArray (userRoles) || userRoles.length === 0) {
        res.status(StatusCodes.FORBIDDEN).json({
            message: 'Have a problem with your role !'
        })
        return
       }
       //b4: dựa theo mảng userRoles của user rồi tìm tiếp trong database để lấy đầy đủ thông tin của role đó
       //đối với các thao tác cần hiệu suất cao khi duyệt qua các phần tử thì dùng set object để tối ưu hiện năng xử lý (tìm kiếm/thêm/xóa) hơn xử lý array thông thường
       //vd : Array.includes() sẽ chậm : O(n) so với Set.has() có độ phức tạp O(1)
       let userPermission = new Set()
       for (const roleName of userRoles) {
        const rolePermissions = await getPermissionsFromRole(roleName)
        rolePermissions.forEach(i => userPermission.add(i))
       }
       console.log('userPermission:',userPermission);
       console.log('Array.from(userPermission):',Array.from(userPermission));
       /*
       b5: kiểm tra quyền truy cập
       -lưu ý nếu không cung cấp mảng requiredPermission hoặc mảng requiredPermission là rỗng thì ý nghĩa ở đây thường là không check quyền
       => luôn cho phép truy cập API_ROOT
       -hàm Every của js sẽ luôn trả về true nếu như mảng sử dụng là rỗng
       */
      const hasPermission = requiredPermission?.every(i => userPermission.has(i))
      if (!hasPermission) {
         res.status(StatusCodes.FORBIDDEN).json({
            message: 'You do not have sufficient permission to access this api'
        })
       }

       //b5: nếu role và permissions hợp lệ thì cho phép đi tiếp
       next()

    } catch (error) {
        // console.log('error authMiddleware_lv3',error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json( { message: 'Oops! Something went wrong .' } )
    }
}

export const rbacMiddleware_level_3 = {
    isValidPermission
}
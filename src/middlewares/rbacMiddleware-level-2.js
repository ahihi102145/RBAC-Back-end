
import { StatusCodes } from 'http-status-codes'
import { MOCK_ROLE_LEVEL_2 } from '~/models/mockDatabases-level2'


//middleware level 2 phức tạp hơn level 1 : lúc này chúng ta sẽ nhận tham số đầu vào là 1 mảng các permissions được phép truy cập vào API_ROOT
// nhận vào requiredPermission  là 1 mảng role được phép truy cập vào api
const isValidPermission = (requiredPermission) => async (req, res, next) => {
    try {
       //b1 : phải hiểu được luồng : middleware RBAC sẽ luôn chạy sau authMiddleware, vì vậy đảm bảo jwt token phải hợp lệ và có dữ liệu decoded
    //    console.log(req.jwtDecoded);

       //b2:lấy roles của user trong dữ liệu payload decoded của jwt refreshTokenAPI
       // lưu ý vào từng loại dự án  , nếu sẵn sàng đánh đổi hiệu năng thì sẽ có những dự án truy cập vào database ở bước này để lấy full thông tin user(bao gồm  cả role) từ db ra sử dụng
       const userRole = req.jwtDecoded.userRole

       //b3: kiểm tra role
       if (!userRole) {
        res.status(StatusCodes.FORBIDDEN).json({
            message: 'Have a problem with your role !'
        })
        return
       }
       //b4: dựa theo role của user rồi tìm tiếp trong database để lấy đầy đủ thông tin của role đó
       const fullUserRole = MOCK_ROLE_LEVEL_2.find(i => i.name === userRole)
       if (!fullUserRole) {
         res.status(StatusCodes.FORBIDDEN).json({
            message: 'Have a problem with your role !'
        })
       }
       /*
       b5: kiểm tra quyền truy cập
       -lưu ý nếu không cung cấp mảng requiredPermission hoặc mảng requiredPermission là rỗng thì ý nghĩa ở đây thường là không check quyền
       => luôn cho phép truy cập API_ROOT
       -hàm Every của js sẽ luôn trả về true nếu như mảng sử dụng là rỗng
       */
      const hasPermission = requiredPermission?.every(i => fullUserRole.permissions.includes(i))
      if (!hasPermission) {
         res.status(StatusCodes.FORBIDDEN).json({
            message: 'You do not have sufficient permission to access this api'
        })
       }

       //b5: nếu role và permissions hợp lệ thì cho phép đi tiếp
       next()

    } catch (error) {
        // console.log('error authMiddleware',error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json( { message: 'Oops! Something went wrong .' } )
    }
}

export const rbacMiddleware_level_2 = {
    isValidPermission
}
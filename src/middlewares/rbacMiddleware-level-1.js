
import { StatusCodes } from 'http-status-codes'

//Đơn giản nhất và cũng là phổ biến nhất, đó là một user chỉ được gắn với 1 role duy nhất
// nhận vào allowedRoles là 1 mảng role được phép truy cập vào api
const isValidPermission = (allowedRoles) => async (req, res, next) => {
    try {
       //b1 : phải hiểu được luồng : middleware RBAC sẽ luôn chạy sau authMiddleware, vì vậy đảm bảo jwt token phải hợp lệ và có dữ liệu decoded
    //    console.log(req.jwtDecoded);

       //b2:lấy roles của user trong dữ liệu payload decoded của jwt refreshTokenAPI
       // lưu ý vào từng loại dự án  , nếu sẵn sàng đánh đổi hiệu năng thì sẽ có những dự án truy cập vào database ở bước này để lấy full thông tin user(bao gồm  cả role) từ db ra sử dụng
       const userRole = req.jwtDecoded.userRole

       //b3: kiểm tra role, đơn giản nếu user ko tồn tại role hoặc role của user ko thuộc scope role hợp lệ của api thì sẽ ko truy cập được
       if (!userRole || !allowedRoles.includes(userRole)) {
        res.status(StatusCodes.FORBIDDEN).json({
            message: 'You are not allowed to access this API'
        })
        return
       }
       //b4: nếu role hợp lệ thì cho phép request đi tiếp (sang controller)
       next()

    } catch (error) {
        // console.log('error authMiddleware',error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json( { message: 'Oops! Something went wrong .' } )

    }

}

export const rbacMiddleware_level_1 = {
    isValidPermission
}

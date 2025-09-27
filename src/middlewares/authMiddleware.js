
import { StatusCodes } from 'http-status-codes'
import { jwtProvider, ACCESS_TOKEN_SECRET_SIGNATURE } from '../providers/JwtProvider.js'


//middelware này sẽ đảm nhiệm việc quan trọng : lấy và xác thực JWT token từ header của request của FE đẩy lên có đúng định dạng không
const isAuthorized = async (req, res, next) => {
    // //cách 1 : lấy access token nằm trong request cookies phía client gửi lên
    // // - withCredentials trong file authorizedAxios và credentials trong CORS ở file app.js đã enable việc này
    // const accessTokenFromCookie = req.cookies?.accessToken
    // if (!accessTokenFromCookie) {
    //     res.status(StatusCodes.UNAUTHORIZED).json( { message: 'Unauthorized! No access token provided in cookies.' } )
    //     return
    // }
    // console.log('accessTokenFromCookie: ', accessTokenFromCookie)
    // console.log('"-------------------"');

    //cách 2:lấy access token nằm trong TH phía FE lưu trong localStorage gửi lên thông qua header
     const accessTokenFromHeader = req.headers?.authorization
    if (!accessTokenFromHeader) {
        res.status(StatusCodes.UNAUTHORIZED).json( { message: 'Unauthorized! No access token provided in cookies.' } )
        return
    }
    // console.log('accessTokenFromHeader: ', accessTokenFromHeader)
    // console.log('accessTokenFromHeader.sub: ', accessTokenFromHeader.substring('Bearer '.length))
    // console.log('"-------------------"');
    try {
        //bước 1 : thực hiện giải mã hóa token xem nó có hợp lệ không
        const accessTokenDecoded = await jwtProvider.verifyToken(
        //    accessTokenFromCookie, // dùng token theo cách 1 ở trên
           accessTokenFromHeader.substring('Bearer '.length), // dùng token theo cách 2 ở trên
           ACCESS_TOKEN_SECRET_SIGNATURE
        )
        // console.log('accessTokenDecoded: ', accessTokenDecoded)
        // console.log('"-------------------"');
        //bước 2: nếu như token hợp lệ thì cần lưu thông tin giải mã đc vào req.jwtDecoded để các controller phía sau có thể sử dụng đc thông tin này
        req.jwtDecoded = accessTokenDecoded

        //bước 3 : cho phép request đi tiếp sang controller phía sau
        next()

    } catch (error) {
        // console.log('error in authMiddleware: ', error)
        //TH01:  nếu cái accessToken nó bị hết hạn (expired) thì trả về lỗi GONE-410 cho FE biết để FE gọi API lấy accessToken mới bằng refreshToken
        if (error.message?.includes('jwt expired')) {
            res.status(StatusCodes.GONE).json( { message: 'Need to refresh token.' } )
            return
        }

        //th02: nếu accessToken không hợp lệ do bất kỳ điều gì thì trả về mã 401  cho FE biết để FE bắt đăng nhập lại/logout tùy truong hợp
        res.status(StatusCodes.UNAUTHORIZED).json( { message: 'Unauthorized! Please login.' } )

    }

}

export const authMiddleware = {
    isAuthorized
}

// Author: TrungQuanDev: https://youtube.com/@trungquandev
import { StatusCodes } from 'http-status-codes'
import ms from 'ms'
import { jwtProvider, ACCESS_TOKEN_SECRET_SIGNATURE, REFRESH_TOKEN_SECRET_SIGNATURE } from '../providers/JwtProvider.js'
// import { MOCK_USER_LEVEL_1 } from '~/models/mockDatabases-level1.js'
// import { MOCK_USER_LEVEL_2 } from '~/models/mockDatabases-level2.js'
import { MOCK_USER_LEVEL_3 } from '../models/mockDatabases-level3.js'
/**
 * Mock nhanh thông tin user thay vì phải tạo Database rồi query.
 */


/**
 * 2 cái chữ ký bí mật quan trọng trong dự án. Dành cho JWT - Jsonwebtokens
 * Lưu ý phải lưu vào biến môi trường ENV trong thực tế cho bảo mật.
 * Ở đây mình làm Demo thôi nên mới đặt biến const và giá trị random ngẫu nhiên trong code nhé.
 * Xem thêm về biến môi trường: https://youtu.be/Vgr3MWb7aOw
 */


const login = async (req, res) => {
  try {
    if (req.body.email !== MOCK_USER_LEVEL_3.EMAIL || req.body.password !== MOCK_USER_LEVEL_3.PASSWORD) {
      res.status(StatusCodes.FORBIDDEN).json({ message: 'Your email or password is incorrect!' })
      return
    }

    // Trường hợp nhập đúng thông tin tài khoản, tạo token và trả về cho phía Client
    // tạo thông tin payload  để đính kèm JWT token : bao gồm id và email của user
    const useInfo = {
      id: MOCK_USER_LEVEL_3.ID,
      email: MOCK_USER_LEVEL_3.EMAIL,
      // role : MOCK_USER_LEVEL_1.ROLE,
      // role : MOCK_USER_LEVEL_2.ROLE,
      role : MOCK_USER_LEVEL_3.ROLES
    }
    // tạo accessToken và refreshToken
    const accessToken = await jwtProvider.generateToken(
      useInfo,
      ACCESS_TOKEN_SECRET_SIGNATURE,
      // 5 // test 5s
      '2h'
    )
    const refreshToken = await jwtProvider.generateToken(
      useInfo,
      REFRESH_TOKEN_SECRET_SIGNATURE,
      // 15
      '14 days'
    )

    /*
    - xử lý trường hợp trả về httpOnly cookie cho phía trình duyệt
    - về maxAge về httpOnly và thư viện ms :https://expressjs.com/en/5x/api.html#res.cookie
    - đối với cái maxAge - thời gian sống của cookie thì phải chuyển đổi từ '14 days'
    *Lưu ý : thời gian sống của cookie khác với thời gian sống của token.
    */

    //https://expressjs.com/en/5x/api.html#res.cookie
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure : true, // chỉ gửi cookie qua giao thức HTTPS
      sameSite : 'none', // cho phép gửi cookie trong các yêu cầu từ các trang web khác
      maxAge: ms('14 days') })
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure : true, // chỉ gửi cookie qua giao thức HTTPS
      sameSite : 'none', // cho phép gửi cookie trong các yêu cầu từ các trang web khác
      maxAge: ms('14 days') })
      // trả về thông tin user cũng như token cho trường hợp FE cần lưu vào localStorage hoặc quản lý state
    res.status(StatusCodes.OK).json({
      ...useInfo,
      accessToken,
      refreshToken,
      message: 'Login API success!'
     })
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(error)
  }
}

const logout = async (req, res) => {
  try {
    //xóa cookies - là làm ngược lại so với gán cookies ở login
    res.clearCookie('accessToken')
    res.clearCookie('refreshToken')

    res.status(StatusCodes.OK).json({ message: 'Logout API success!' })
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(error)
  }
}

const refreshToken = async (req, res) => {
  try {
    //cách 1 : lấy luôn cookies đã đính kèm vào req.cookies
    // const refreshTokenFromCookies = req.cookies?.refreshToken
    //cách 2: lấy từ localStorage hoặc từ state quản lý của FE gửi lên trong body, header
    const refreshTokenFromBody = req.body?.refreshToken
    //verify/ giải mã cái refreshToken xem có hợp lệ hay không
    const refreshTokenDecoded = await jwtProvider.verifyToken(
          //  refreshTokenFromCookies, // dùng token theo cách 1 ở trên
           refreshTokenFromBody, // dùng token theo cách 2 ở trên
           REFRESH_TOKEN_SECRET_SIGNATURE
        )
    // đoạn này vì chỉ lưu các thông tin unique và cố định user trong token rồi , vì vậy có thể lấy luôn từ decoded ra , tiết kiêm query vào DB lấy data mới
        const useInfo = {
          id: refreshTokenDecoded.id,
          email: refreshTokenDecoded.email,
          role : refreshTokenDecoded.role
        }
    // console.log('refreshTokenDecoded: ', refreshTokenDecoded)
    // tạo accessToken mới
    const accessToken = await jwtProvider.generateToken(
      useInfo,
      ACCESS_TOKEN_SECRET_SIGNATURE,
      // 5 // test 5s
      '1h'
    )
    // res lại cookies accessToken mới cho trường hợp dùng httpOnly cookies
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure : true, // chỉ gửi cookie qua giao thức HTTPS
      sameSite : 'none', // cho phép gửi cookie trong các yêu cầu từ các trang web khác
      maxAge: ms('14 days') })
    // trả về accessToken mới cho trường hợp FE cần update lại  localStorage hoặc state quản lý

    res.status(StatusCodes.OK).json({ accessToken })
  } catch (error) {
    // console.log(error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Refresh Token API falied!' })
  }
}

export const userController = {
  login,
  logout,
  refreshToken
}
